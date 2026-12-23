//
// MOTIF Phase 2 Nyquist validation Playwright tests.
//
// Named to match playwright.config.ts testMatch (/smoke\.spec\.ts/) so the
// existing dev + preview projects and webServer commands pick it up.
//
// Covers browser-level Phase 2 gaps not asserted by tests/smoke.spec.ts:
//   - AC4: five-world shell non-interactive cards, single interactive control,
//     responsive grid columns (1 / 2 / 3)
//   - AC5: prefers-reduced-motion disables UI transitions and shows the note
//   - AC1/AC2: Add 5 populates the selected kind, Reset preserves the
//     configured population, matrix cells disable while running
//   - AC1: population is guarded at the 120-entity cap
//   - AC5: WebGL failure shows the fallback panel and disables controls
//
import { test, expect } from '@playwright/test';

async function enterEmergence(page: import('@playwright/test').Page) {
	await page.goto('/');
	await page.getByRole('button', { name: /Enter EMERGENCE/ }).click();
	await expect(page.getByRole('heading', { level: 1, name: '01 EMERGENCE' })).toBeVisible();
}

test('AC4: five-world shell is responsive and only EMERGENCE is interactive', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'MOTIF' })).toBeVisible();
	await expect(
		page.getByText('Create systems. Experiment with possibilities. Discover outcomes you never explicitly designed.'),
	).toBeVisible();

	for (const title of ['01 EMERGENCE', '02 SPATIAL', '03 ENVIRONMENT', '04 TOPOLOGY', '05 CONTROL']) {
		await expect(page.getByRole('heading', { name: title })).toBeVisible();
	}
	await expect(page.getByText('Coming Soon')).toHaveCount(4);

	const interactive = page.locator(
		'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
	);
	await expect(interactive).toHaveCount(1);
	await expect(page.getByTestId('enter-emergence')).toBeVisible();

	for (const id of ['02', '03', '04', '05']) {
		const card = page.getByTestId(`world-card-${id}`);
		await expect(card).toBeVisible();
		await expect(card.locator('a, button, input, select, textarea')).toHaveCount(0);
		await expect(card.locator('[tabindex]')).toHaveCount(0);
		await expect(card.locator('[role="button"]')).toHaveCount(0);
		await expect(card.getByText('Coming Soon')).toBeVisible();
	}

	const columns = async () =>
		page.locator('.world-grid').evaluate(el =>
			getComputedStyle(el).gridTemplateColumns
				.split(' ')
				.map(part => part.trim())
				.filter(Boolean).length,
		);
	for (const [width, expected] of [
		[375, 1],
		[800, 2],
		[1280, 3],
	] as const) {
		await page.setViewportSize({ width, height: 900 });
		await expect.poll(columns).toBe(expected);
	}
	await page.setViewportSize({ width: 1280, height: 900 });
});

test('AC5: reduced motion preference disables UI transitions and shows the note', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await enterEmergence(page);
	await expect(
		page.getByText('Reduced motion is on: your system setting is being honoured.'),
	).toBeVisible();
	const styles = await page.getByTestId('btn-start-pause').evaluate(el => {
		const computed = getComputedStyle(el);
		return { transitionDuration: computed.transitionDuration, animationName: computed.animationName };
	});
	expect(styles.transitionDuration).toBe('0s');
	expect(styles.animationName).toBe('none');
});

test('AC1/AC2: Add 5 populates selected kind, Reset preserves population, matrix disables while running', async ({
	page,
}) => {
	await enterEmergence(page);
	await expect(page.getByTestId('entities')).toHaveText('28');
	await expect(page.getByTestId('kind-counts')).toContainText('8 Fleeing');

	await page.getByRole('radio', { name: 'Fleeing' }).check();
	await page.getByRole('button', { name: 'Add 5 Fleeing entities' }).click();
	await expect(page.getByTestId('entities')).toHaveText('33');
	await expect(page.getByTestId('kind-counts')).toContainText('13 Fleeing');
	await expect(page.getByTestId('tick')).toHaveText('0');

	await page.getByRole('button', { name: 'Reset experiment to starting configuration' }).click();
	await expect(page.getByTestId('entities')).toHaveText('33');
	await expect(page.getByTestId('kind-counts')).toContainText('13 Fleeing');

	const cell = page.getByTestId('matrix-cell-seeking-fleeing');
	await expect(cell).toBeEnabled();
	await page.getByRole('button', { name: 'Start simulation' }).click();
	await expect(page.getByRole('button', { name: 'Pause simulation' })).toBeVisible();
	await expect(cell).toBeDisabled();
	await page.getByRole('button', { name: 'Pause simulation' }).click();
	await expect(cell).toBeEnabled();
});

test('AC5/2.3: gameplay layout is two-column on desktop, one-column on mobile, and status stays action-only', async ({
	page,
}) => {
	await enterEmergence(page);
	const main = page.locator('.emergence-main');
	await page.setViewportSize({ width: 1280, height: 900 });
	await expect
		.poll(() => main.evaluate(el => getComputedStyle(el).display))
		.toBe('grid');
	const desktopColumns = await main.evaluate(
		el => getComputedStyle(el).gridTemplateColumns.split(' ').filter(Boolean).length,
	);
	expect(desktopColumns).toBe(2);

	await page.setViewportSize({ width: 375, height: 800 });
	await expect
		.poll(() => main.evaluate(el => getComputedStyle(el).display))
		.toBe('flex');
	await expect
		.poll(() => main.evaluate(el => getComputedStyle(el).flexDirection))
		.toBe('column');
	await page.setViewportSize({ width: 1280, height: 900 });

	await page.getByRole('button', { name: 'Start simulation' }).click();
	await expect
		.poll(async () => Number(await page.getByTestId('tick').innerText()), { timeout: 10_000 })
		.toBeGreaterThan(1);
	// The live region must not announce per-tick values.
	await expect(page.getByRole('status')).toHaveText('Running');
	await page.getByRole('button', { name: 'Pause simulation' }).click();
});

test('AC1: Add 5 respects the 120-entity population cap', async ({ page }) => {
	await enterEmergence(page);
	const addFive = page.getByTestId('btn-add-5');
	for (let i = 0; i < 30; i++) {
		if (await addFive.isDisabled()) break;
		await addFive.click();
	}
	const total = Number(await page.getByTestId('entities').innerText());
	expect(total, 'population must never exceed the 120-entity cap').toBeLessThanOrEqual(120);
	await expect(addFive).toBeDisabled();
	await expect(page.getByText('Population limit reached (120). Remove entities to add more.')).toBeVisible();
});

test('AC5: WebGL failure renders the fallback panel and disables simulation controls', async ({ page }) => {
	await page.addInitScript(() => {
		const originalGetContext = HTMLCanvasElement.prototype.getContext;
		HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
			if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return null;
			return (originalGetContext as (...params: unknown[]) => unknown).call(this, type, ...args);
		} as typeof HTMLCanvasElement.prototype.getContext;
	});
	await enterEmergence(page);
	await expect(page.getByTestId('webgl-fallback')).toBeVisible();
	for (const testId of ['btn-start-pause', 'btn-add-5']) {
		await expect(page.getByTestId(testId)).toBeDisabled();
	}
	await expect(page.getByRole('button', { name: 'Place' })).toBeDisabled();
	await expect(page.getByRole('button', { name: 'Remove' })).toBeDisabled();
});
