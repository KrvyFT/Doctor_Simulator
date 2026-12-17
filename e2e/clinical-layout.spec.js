const { test, expect } = require('@playwright/test');

async function startShift(page, viewport) {
    await page.setViewportSize(viewport);
    await page.addInitScript(() => localStorage.setItem('dutyDoctorSim.save.v1', JSON.stringify({
        version: 1, tutorialPromptSeen: true,
        settings: { reduceMotion: true, music: false, sfx: false }
    })));
    await page.goto('/');
    await page.locator('#btnCampaign').click();
    await page.locator('[data-diff="easy"]').click();
    await page.locator('#btnDiffNext').click();
    await page.locator('#btnDeptNext').click();
    await page.locator('#btnStartShift').click();
}

test('wide desktop keeps patient details left, treatment and beds center, and history right', async ({ page }) => {
    await startShift(page, { width: 1920, height: 1000 });
    const chart = page.getByRole('complementary', { name: '历史病历' });
    await expect(chart).toContainText('选择患者后');
    await page.locator('.slot-cell:not(.empty-slot)').first().click();
    await expect(chart.getByRole('heading', { name: '既往史' })).toBeVisible();
    const name = (await page.locator('#narrativeScroll .narrative-title').innerText()).split(' · ')[0];
    await expect(chart).toContainText(name);
    const [patient, controls, beds, history] = await Promise.all(
        ['#narrativeScroll', '#patientActionButtons', '.right-slots', '#patientHistory'].map(sel => page.locator(sel).boundingBox())
    );
    expect(patient.x + patient.width).toBeLessThan(controls.x);
    expect(controls.x + controls.width).toBeLessThan(beds.x);
    expect(beds.x + beds.width).toBeLessThan(history.x);
    await page.locator('#btnFullChart').click();
    await expect(chart).toBeFocused();
    await expect(page.locator('#modalContainer')).toBeEmpty();
    const outpatient = chart.getByRole('button', { name: '门急诊' });
    await outpatient.click();
    await expect(outpatient).toHaveAttribute('aria-pressed', 'true');
    await page.locator('#btnPhysicalExam').click();
    await expect(chart).toContainText('本次查体');
    await expect(outpatient).toHaveAttribute('aria-pressed', 'true');
    const firstPatientId = await chart.getAttribute('data-patient-id');
    await page.locator('.slot-cell:not(.empty-slot)').nth(1).click();
    await expect(chart).not.toHaveAttribute('data-patient-id', firstPatientId);
    const nextName = (await page.locator('#narrativeScroll .narrative-title').innerText()).split(' · ')[0];
    await expect(chart).toContainText(nextName);
    await expect(chart).not.toContainText('本次查体');
});

test('compact screens retain the patient drawer and the full-chart modal', async ({ page }) => {
    await startShift(page, { width: 390, height: 844 });
    await expect(page.locator('#patientHistory')).toBeHidden();
    await page.locator('.slot-cell:not(.empty-slot)').first().click();
    await expect(page.locator('#leftNarrative')).toHaveClass(/drawer-open/);
    await page.locator('#btnFullChart').click();
    const modal = page.locator('#modalContainer').getByRole('dialog');
    await expect(modal.getByRole('heading', { name: /完整病历/ })).toBeVisible();
    await expect(modal.getByRole('heading', { name: '既往史' })).toBeVisible();
    await modal.locator('#fullChartClose').click();
    await expect(modal).toHaveCount(0);
    await expect(page.locator('#leftNarrative')).toHaveClass(/drawer-open/);
});

test('desktop notifications keep the desk stable and the bottom controls in view', async ({ page }) => {
    await startShift(page, { width: 1440, height: 720 });
    await page.locator('.slot-cell:not(.empty-slot)').first().click();
    await page.evaluate(() => {
        gameState.notifications = [];
        renderNotifications();
    });
    const desk = page.locator('.main-hud');
    const initial = await desk.boundingBox();
    expect(initial.y).toBeLessThanOrEqual(100);
    await page.evaluate(() => {
        const p = gameState.patients.find(patient => patient.status === 'active');
        pushNotification('admit', p.uid, p.slotKey, '新患者入院');
    });
    await expect(page.locator('.notification-card').first()).toBeVisible();
    expect(await desk.boundingBox()).toEqual(initial);
    for (const width of [1440, 1834, 1024]) {
        await page.setViewportSize({ width, height: 720 });
        await expect(page.locator('#btnStandby15')).toBeInViewport({ ratio: 1 });
        const slots = page.locator('.slot-grid').first();
        expect(await slots.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(3);
    }
});

test('rating marker tracks all five ticks and discharge reconciles +56 to +64', async ({ page }) => {
    await startShift(page, { width: 1440, height: 800 });
    for (const [index, rating] of [100, 50, 0, -50, -100].entries()) {
        await page.evaluate(value => {
            gameState.shiftRating = value;
            updateShiftRatingDisplay();
        }, rating);
        const tick = await page.locator('.rating-scale span').nth(index).evaluate(el => {
            const range = document.createRange();
            range.selectNodeContents(el);
            return range.getBoundingClientRect().toJSON();
        });
        const marker = await page.locator('#ratingPointer').boundingBox();
        expect(Math.abs(marker.x + marker.width / 2 - (tick.x + tick.width / 2))).toBeLessThan(1);
        await expect(page.locator('#ratingCurrent')).toHaveText('当班 ' + (rating > 0 ? '+' : '') + rating);
    }

    await page.evaluate(() => {
        const [outpatient, inpatient] = gameState.patients;
        gameState.patients = [outpatient, inpatient];
        Object.assign(outpatient, { name: '罗涛', slotKey: 'op-01', complexity: -96 });
        Object.assign(inpatient, { slotKey: 'wd-01', complexity: -39 });
        gameState.notifications = [];
        gameState.difficulty = 'normal';
        gameState.usedHintsThisShift = gameState.runFlags.usedHints = false;
        calculateShiftRating();
        renderHUD();
    });
    await expect(page.locator('#ratingCurrent')).toHaveText('当班 +56');
    await page.locator('[data-slot="op-01"]').click();
    await page.locator('#btnFinishDiagnosis').click();
    await expect(page.locator('#ratingCurrent')).toHaveText('当班 +64');
    const notice = page.locator('[data-notif-type="finish_diag"]');
    await expect(notice).toContainText('当班净变化 +8 · 总分 -52');
    await notice.click();
    const receipt = page.locator('.score-receipt');
    await expect(receipt).toContainText('离院后负荷与床位压力变化+20');
    await expect(receipt).toContainText('本次诊断完整性-12');
    await expect(receipt).toContainText('+56 → +64（+8）');
    await expect(receipt).toContainText('1056 → 1004（-52）');
    await expect(receipt).toContainText('-50，本次未扣');
    await page.locator('#completenessDetailClose').click();
    await page.locator('[data-slot="wd-01"]').click();
    await page.locator('#btnDischarge').click();
    await page.locator('[data-notif-type="followup"]').first().click();
    await expect(receipt).toContainText('+64 → +88（+24）');
});

test('exam search keeps selections across groups and adds individually rounded durations', async ({ page }) => {
    await startShift(page, { width: 1440, height: 800 });
    await page.locator('.slot-cell:not(.empty-slot)').first().click();
    const before = await page.evaluate(() => {
        gameState.difficulty = 'hard';
        return gameState.gameMinutes;
    });
    await page.locator('#btnExam').click();
    const groups = page.locator('.exam-group');
    await expect(groups.first().locator('h3')).toHaveText('肾内科常见检查');
    await expect(groups.last().locator('h3')).toHaveText('其他一般检查');
    const search = page.locator('#examSearch');
    const confirm = page.locator('#examConfirm');
    await expect(confirm).toBeDisabled();
    await search.fill('肾超');
    await expect(groups.first()).toContainText('肾脏超声');
    await expect(page.locator('[data-exam-id="us_renal"]')).toBeVisible();
    await search.fill('XCG');
    const cbc = groups.first().locator('[data-exam-id="cbc"]');
    await cbc.click();
    await expect(confirm).toContainText('1 项 · 20 分钟');
    await search.fill('M R I');
    await groups.last().locator('[data-exam-id="mri"]').click();
    await expect(confirm).toContainText('2 项 · 55 分钟');
    await search.fill('不存在的项目');
    await expect(page.locator('#examEmpty')).toBeVisible();
    await search.fill('CBC');
    await expect(cbc).toHaveAttribute('aria-pressed', 'true');
    await cbc.click();
    await expect(confirm).toContainText('1 项 · 35 分钟');
    await cbc.click();
    await expect(page.locator('#ratingCurrent')).toBeAttached();
    expect(await page.evaluate(() => gameState.gameMinutes)).toBe(before);
    await confirm.click();
    expect(await page.evaluate(() => gameState.gameMinutes)).toBe(before + 55);
    await expect(page.locator('#narrativeScroll')).toContainText('磁共振');
    await expect(page.locator('#narrativeScroll')).toContainText('血常规');
    await page.locator('#btnExam').click();
    await expect(cbc).toBeDisabled();
    await page.locator('[data-exam-id="ua"]').click();
    await page.locator('#examClose').click();
    expect(await page.evaluate(() => gameState.gameMinutes)).toBe(before + 55);
});

test('visit supplement keeps each result paired with its exam on desktop and mobile', async ({ page }) => {
    for (const width of [1440, 390]) {
        await startShift(page, { width, height: 844 });
        await page.evaluate(() => {
            const p = gameState.patients[0];
            p.hasSeenPhysicalExam = true;
            p.examsDone = [
                { displayName: '血常规（CBC）', result: '正常' },
                { displayName: '心电图（ECG）', result: '检查结果已回报（示例）' },
                { displayName: '头颅计算机断层扫描（头颅 CT）', result: '第一行；保留原文\n第二行' }
            ];
            selectPatient(p.uid, p.slotKey);
        });
        await page.locator('#btnFullChart').click();
        const block = page.locator(width === 390 ? '#fullChartBody .chart-supplement' : '#patientHistory .chart-supplement');
        await expect(block.locator('h4').first()).toHaveText('本次查体');
        await expect(block).toContainText('3 项');
        await expect(block.locator('dd')).toHaveText(['正常', '已回报（示例）', '第一行；保留原文 第二行']);
        expect(await block.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    }
});
