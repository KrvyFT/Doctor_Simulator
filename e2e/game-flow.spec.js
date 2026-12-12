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
