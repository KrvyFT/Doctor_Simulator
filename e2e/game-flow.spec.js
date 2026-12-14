const { test, expect } = require('@playwright/test');

test('player can start a shift, treat a patient, and hand off', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));

    // Enable in-game hints so the test can choose case-authored correct options
    // through the same visible controls a player uses.
    await page.goto('/');
    await page.evaluate(() => {
        localStorage.setItem('dutyDoctorSim.save.v1', JSON.stringify({
            version: 1,
            settings: { hintsEnabled: true, reduceMotion: true }
        }));
    });
    await page.reload();
    await expect(page).toHaveTitle('值班医生模拟器');
    await expect(page.locator('#btnCampaign')).toBeEnabled();

    await page.locator('#btnCampaign').click();
    await page.locator('[data-diff="easy"]').click();
    await page.locator('#btnDiffNext').click();
    await page.locator('#btnDeptNext').click();
    await page.locator('#btnStartShift').click();

    await expect(page.locator('.game-header')).toBeVisible();
    const firstPatientSlot = page.locator('.slot-cell:not(.empty-slot)').first();
    await expect(firstPatientSlot).toBeVisible();
    await firstPatientSlot.click();
    await expect(page.locator('#btnDiag')).toBeVisible();

    // Read only the selected synthetic case's authored answer IDs; all actions
    // below are still performed through the rendered game UI.
    const patient = await page.evaluate(() => {
        const selected = gameState.patients.find(item => item.uid === gameState.selectedPatientId);
        if (!selected) return null;
        return {
            uid: selected.uid,
            correctDrugIds: selected.caseData.correctDrugIds || [],
            correctDeviceIds: selected.caseData.correctDeviceIds || [],
            correctDiagnosisId: (selected.caseData.diagnosisOptions || []).find(option => option.correct)?.id
        };
    });
    expect(patient).not.toBeNull();
    expect(patient.correctDiagnosisId).toBeTruthy();

    await page.locator('#btnDiag').click();
    const correctDiagnosis = page.locator('.diag-option:has(.hint-badge)').first();
    await expect(correctDiagnosis).toBeVisible();
    await correctDiagnosis.click();
    await page.locator('#diagConfirm').click();
    await expect(page.locator('#leftNarrative')).toContainText('诊断');

    if (patient.correctDrugIds.length > 0 || patient.correctDeviceIds.length === 0) {
        await page.locator('#btnDrug').click();
        const correctDrugs = page.locator('.short-list-option[data-drug-choice]:has(.hint-badge)');
        await expect(correctDrugs.first()).toBeVisible();
        const drugCount = await correctDrugs.count();
        for (let index = 0; index < drugCount; index++) {
            await correctDrugs.nth(index).click();
        }
        await page.locator('#drugConfirm').click();
    }

    if (patient.correctDeviceIds.length > 0) {
        await page.locator('#btnDevice').click();
        const correctDevices = page.locator('.short-list-option[data-device-choice]:has(.hint-badge)');
        await expect(correctDevices.first()).toBeVisible();
        const deviceCount = await correctDevices.count();
        for (let index = 0; index < deviceCount; index++) {
            await correctDevices.nth(index).click();
        }
        await page.locator('#devConfirm').click();
    }

    const treatmentState = await page.evaluate(() => {
        const selected = gameState.patients.find(item => item.uid === gameState.selectedPatientId);
        return {
            diagnosisCorrect: selected?.diagnosisCorrect,
            treatmentResolved: selected?.treatmentResolved,
            correctDiagnoses: gameState.correctDiagnoses,
            correctTreatments: gameState.correctTreatments
        };
    });
    expect(treatmentState.diagnosisCorrect).toBe(true);
    expect(treatmentState.treatmentResolved).toBe(true);
    expect(treatmentState.correctDiagnoses).toBe(1);
    expect(treatmentState.correctTreatments).toBe(1);

    page.once('dialog', dialog => dialog.accept());
    await page.locator('#btnMenuLeave').click();
    await expect(page.locator('#screenContainer h2')).toHaveText('提前离岗结算');
    await expect(page.locator('#btnNextAction')).toBeVisible();

    expect(pageErrors).toEqual([]);
});

test('outpatient finish diagnosis scores in real time, shows detail modal, and returns patient if deteriorating within 5 min', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));

    await page.goto('/');
    await page.evaluate(() => {
        localStorage.setItem('dutyDoctorSim.save.v1', JSON.stringify({
            version: 1,
            settings: { hintsEnabled: true, reduceMotion: true }
        }));
    });
    await page.reload();

    await page.locator('#btnCampaign').click();
    await page.locator('[data-diff="normal"]').click();
    await page.locator('#btnDiffNext').click();
    await page.locator('#btnDeptNext').click();
    await page.locator('#btnStartShift').click();

    // Ensure an outpatient (op-*) exists deterministically regardless of initial random draw,
    // and also verify ward patients still show "办理出院".
    const wardSlot = page.locator('.slot-cell[data-slot^="wd-"]:not(.empty-slot)').first();
    if (await wardSlot.count() > 0) {
        await wardSlot.click();
        await expect(page.locator('#btnDischarge')).toBeVisible();
        await expect(page.locator('#btnFinishDiagnosis')).toHaveCount(0);
    }

    await page.evaluate(() => {
        const hasOp = gameState.patients.some(p => p.status === 'active' && p.slotKey?.startsWith('op-'));
        if (!hasOp) {
            const opCase = getCasePool(gameState.department).find(c => !c.critical && !c.needsAdmission);
            if (opCase) spawnPatient(opCase, { allowVariant: true });
        }
    });

    // Pick an outpatient slot (op-*)
    const opSlot = page.locator('.slot-cell[data-slot^="op-"]:not(.empty-slot)').first();
    await expect(opSlot).toBeVisible();
    await opSlot.click();

    await expect(page.locator('#btnFinishDiagnosis')).toBeVisible();
    await expect(page.locator('#btnDischarge')).toHaveCount(0);

    // Do a diagnosis first so we can verify records are retained after return
    await page.locator('#btnDiag').click();
    await page.locator('.diag-option:has(.hint-badge)').first().click();
    await page.locator('#diagConfirm').click();

    const beforeFinish = await page.evaluate(() => {
        const p = gameState.patients.find(item => item.uid === gameState.selectedPatientId);
        return { uid: p.uid, name: p.name, minutes: gameState.gameMinutes, diagId: p.diagnosisId };
    });

    // Click finish diagnosis without treatment -> immediate discharge, 0 time cost, notification appears
    await page.locator('#btnFinishDiagnosis').click();

    const afterFinish = await page.evaluate((uid) => {
        const p = gameState.patients.find(item => item.uid === uid);
        const prob = p?.postDischargeMonitor?.returnProbability;
        if (p?.postDischargeMonitor) {
            // Pin the probability draw in E2E after asserting the production probability cap (<= 60%).
            p.postDischargeMonitor.returnRoll = 0.1;
        }
        return {
            status: p?.status,
            minutes: gameState.gameMinutes,
            hasMonitor: !!p?.postDischargeMonitor?.active,
            returnProbability: prob
        };
    }, beforeFinish.uid);
    expect(afterFinish.status).toBe('discharged');
    expect(afterFinish.minutes).toBe(beforeFinish.minutes);
    expect(afterFinish.hasMonitor).toBe(true);
    expect(afterFinish.returnProbability).toBeGreaterThan(0);
    expect(afterFinish.returnProbability).toBeLessThanOrEqual(0.6);

    // Click finish_diag notification to open completeness detail modal
    const finishNotif = page.locator('.notification-card[data-notif-type="finish_diag"]').first();
    await expect(finishNotif).toBeVisible();
    await expect(finishNotif).toContainText('诊断结束');
    await expect(finishNotif).toContainText(beforeFinish.name);
    await finishNotif.click();
    await expect(page.locator('#completenessDetailClose')).toBeVisible();
    await page.locator('#completenessDetailClose').click();

    // Advance 15 minutes -> crosses 5-minute window -> untreated patient deteriorates severely and returns
    await page.locator('#btnStandby15').click();

    const returnNotif = page.locator('.notification-card[data-notif-type="return_urgent"]').first();
    await expect(returnNotif).toBeVisible();
    await expect(returnNotif).toContainText('病情恶化返院');
    await expect(returnNotif).toContainText(beforeFinish.name);

    // Clicking urgent return notification jumps directly to returned patient with retained diagnosis
    await returnNotif.click();
    const returnedState = await page.evaluate((uid) => {
        const p = gameState.patients.find(item => item.uid === uid);
        return {
            selectedId: gameState.selectedPatientId,
            status: p?.status,
            slotKey: p?.slotKey,
            isReturned: p?.isReturned,
            diagId: p?.diagnosisId,
            returnHospitalCount: gameState.returnHospitalCount
        };
    }, beforeFinish.uid);
    expect(returnedState.selectedId).toBe(beforeFinish.uid);
    expect(returnedState.status).toBe('active');
    expect(returnedState.slotKey?.startsWith('op-')).toBe(true);
    expect(returnedState.isReturned).toBe(true);
    expect(returnedState.diagId).toBe(beforeFinish.diagId);
    expect(returnedState.returnHospitalCount).toBeGreaterThanOrEqual(1);

    expect(pageErrors).toEqual([]);
});
