//
// MOTIF smoke + acceptance test (Playwright)
//
// Runs against both the dev server and the production preview build:
//  - five-world shell with Worlds 02–05 marked Coming Soon
//  - enter EMERGENCE via keyboard; focus moves to the heading and returns to
//    Enter EMERGENCE after Back
//  - default experiment populated, paused at tick 0; Start/Pause/Step/Reset
//  - semantic 3×3 matrix table with nine native selects
//  - status live region announces state changes only
//  - non-colour entity geometry inspected in the live Three.js scene
//  - matrix edits produce reproducible, measurable state differences
//  - CSP: no securitypolicyviolation events, no console/page errors
//
import { test, expect, type Page } from '@playwright/test';

const KINDS = [
	{ id: 'seeking', label: 'Seeking', geometry: 'OctahedronGeometry', count: 14 },
	{ id: 'fleeing', label: 'Fleeing', geometry: 'TetrahedronGeometry', count: 8 },
	{ id: 'neutral', label: 'Neutral', geometry: 'TorusGeometry', count: 6 },
] as const;

// Capture CSP violations and console/page errors from before page load.
async function collectPageErrors(page: Page) {
	const consoleErrors: string[] = [];
	const pageErrors: string[] = [];
	page.on('console', (message) => {
		if (message.type() === 'error') consoleErrors.push(message.text());
	});
	page.on('pageerror', (error) => pageErrors.push(String(error)));
	await page.addInitScript(() => {
		(globalThis as unknown as { __cspViolations: unknown[] }).__cspViolations = [];
		document.addEventListener('securitypolicyviolation', (event) => {
			(globalThis as unknown as { __cspViolations: unknown[] }).__cspViolations.push({
				directive: event.violatedDirective,
				blockedURI: event.blockedURI,
			});
		});
	});
	return { consoleErrors, pageErrors };
}

async function cspViolations(page: Page) {
	return page.evaluate(() => (globalThis as unknown as { __cspViolations: unknown[] }).__cspViolations);
}

const tick = (page: Page) => page.getByTestId('tick');
const tickValue = async (page: Page) => Number(await tick(page).innerText());

async function enterEmergence(page: Page) {
	await page.goto('/');
	await page.getByRole('button', { name: 'Enter EMERGENCE prototype' }).click();
	await expect(page.getByRole('heading', { level: 1, name: '01 EMERGENCE' })).toBeVisible();
}

async function stepTimes(page: Page, times: number) {
	const button = page.getByRole('button', { name: 'Step one tick' });
	for (let i = 0; i < times; i++) await button.click();
}

const separation = (page: Page) => page.getByTestId('readout-separation').innerText();

// Entities as actually rendered in the Three.js scene (no synthetic DOM mirror).
async function sceneEntities(page: Page) {
	return page.evaluate(() => {
		const scene = (window as unknown as { __motifScene?: { traverse: (cb: (o: unknown) => void) => void } })
			.__motifScene;
		if (!scene) return null;
		const rows: { kind: string; x: number; z: number }[] = [];
		scene.traverse((object) => {
			const mesh = object as {
				isMesh?: boolean;
				name?: string;
				position?: { x: number; z: number };
				geometry?: { type: string };
			};
			if (mesh.isMesh && mesh.name?.startsWith('entity-') && mesh.position) {
				rows.push({ kind: mesh.name.replace('entity-', ''), x: mesh.position.x, z: mesh.position.z });
			}
		});
		return rows.sort((a, b) => a.x - b.x || a.z - b.z);
	});
}

async function sceneDigest(page: Page) {
	const rows = await sceneEntities(page);
	return JSON.stringify(rows?.map(r => [r.kind, r.x.toFixed(6), r.z.toFixed(6)]));
}

async function meanNearestSeekingNeutral(page: Page) {
	const rows = (await sceneEntities(page)) ?? [];
	const seeking = rows.filter(r => r.kind === 'seeking');
	const neutral = rows.filter(r => r.kind === 'neutral');
	let total = 0;
	for (const s of seeking) {
		let best = Infinity;
		for (const n of neutral) best = Math.min(best, Math.hypot(s.x - n.x, s.z - n.z));
		total += best;
	}
	return total / seeking.length;
}

test('AC1/AC2: default experiment, controls and reproducible matrix effect', async ({ page }) => {
	const { consoleErrors, pageErrors } = await collectPageErrors(page);

	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'MOTIF' })).toBeVisible();
	for (const title of ['01 EMERGENCE', '02 SPATIAL', '03 ENVIRONMENT', '04 TOPOLOGY', '05 CONTROL']) {
		await expect(page.getByRole('heading', { name: title })).toBeVisible();
	}
	await expect(page.getByText('Coming Soon')).toHaveCount(4);

	await page.getByRole('button', { name: 'Enter EMERGENCE prototype' }).click();
	await expect(page.getByRole('heading', { level: 1, name: '01 EMERGENCE' })).toBeVisible();

	// AC1: default experiment 14/8/6 = 28, paused at tick 0.
	await expect(page.getByTestId('kind-counts')).toContainText('14 Seeking');
	await expect(page.getByTestId('kind-counts')).toContainText('8 Fleeing');
	await expect(page.getByTestId('kind-counts')).toContainText('6 Neutral');
	await expect(page.getByTestId('entities')).toHaveText('28');
	await expect(tick(page)).toHaveText('0');
	await expect(page.getByRole('button', { name: 'Start simulation' })).toBeVisible();

	// AC1: metric hook exists, has a valid value, and updates as ticks advance.
	const metric = page.getByTestId('metric');
	await expect(metric).toBeVisible();
	await expect(metric).toHaveText(/^\d+\.\d{6}$/);
	const metricAtZero = await metric.innerText();
	await stepTimes(page, 5);
	await expect(tick(page)).toHaveText('5');
	expect(await metric.innerText()).not.toBe(metricAtZero);

	// AC1: reset returns to tick 0.
	await page.getByRole('button', { name: 'Reset experiment to starting configuration' }).click();
	await expect(tick(page)).toHaveText('0');

	// AC2: baseline 60 deterministic ticks, repeated exactly.
	await stepTimes(page, 60);
	const baseline1 = await separation(page);
	const digest1 = await sceneDigest(page);
	await expect(tick(page)).toHaveText('60');

	await page.getByRole('button', { name: 'Reset experiment to starting configuration' }).click();
	await expect(tick(page)).toHaveText('0');
	await stepTimes(page, 60);
	expect(await separation(page)).toBe(baseline1);
	expect(await sceneDigest(page)).toBe(digest1);

	// AC2: change Seeking → Fleeing from Seek to Flee; rerun from the same snapshot.
	const seekFlee = page.getByTestId('matrix-cell-seeking-fleeing');
	await expect(seekFlee).toHaveValue('seek');
	await seekFlee.selectOption('flee');
	await expect(seekFlee).toHaveValue('flee');
	// Edits apply from the next tick; reset reruns from the same starting snapshot.
	await expect(page.locator('.rules-note')).toContainText('apply from the next tick');
	await page.getByRole('button', { name: 'Reset experiment to starting configuration' }).click();
	await expect(tick(page)).toHaveText('0');
	await stepTimes(page, 60);
	await expect(tick(page)).toHaveText('60');
	expect(await separation(page)).not.toBe(baseline1);
	expect(await sceneDigest(page)).not.toBe(digest1);

	// AC2/AC5: a change involving a Neutral KIND must have the expected attraction effect.
	await page.getByRole('button', { name: 'Reset experiment to starting configuration' }).click();
	await expect(tick(page)).toHaveText('0');
	await stepTimes(page, 60);
	const neutralDigest = await sceneDigest(page);
	const neutralDistance = await meanNearestSeekingNeutral(page);

	await page.getByRole('button', { name: 'Reset experiment to starting configuration' }).click();
	await expect(tick(page)).toHaveText('0');
	await stepTimes(page, 60);
	expect(await sceneDigest(page)).toBe(neutralDigest);

	const seekNeutral = page.getByTestId('matrix-cell-seeking-neutral');
	await expect(seekNeutral).toHaveValue('neutral');
	await seekNeutral.selectOption('seek');
	await page.getByRole('button', { name: 'Reset experiment to starting configuration' }).click();
	await expect(tick(page)).toHaveText('0');
	await stepTimes(page, 60);
	expect(await sceneDigest(page)).not.toBe(neutralDigest);
	expect(await meanNearestSeekingNeutral(page)).toBeLessThan(neutralDistance);

	// AC6: no CSP violations or errors during the whole session.
	expect(await cspViolations(page)).toEqual([]);
	expect(pageErrors).toEqual([]);
	expect(consoleErrors).toEqual([]);
});

test('AC1/AC5: Start/Pause/Reset and the status live region', async ({ page }) => {
	await enterEmergence(page);
	const status = page.getByRole('status');
	await expect(status).toHaveText('Paused');

	await page.getByRole('button', { name: 'Start simulation' }).click();
	await expect(status).toHaveText('Running');
	await expect.poll(() => tickValue(page), { timeout: 10_000 }).toBeGreaterThan(0);

	await page.getByRole('button', { name: 'Pause simulation' }).click();
	await expect(status).toHaveText('Paused');
	const pausedTick = await tickValue(page);
	await page.waitForTimeout(400);
	expect(await tickValue(page)).toBe(pausedTick);

	await page.getByRole('button', { name: 'Reset experiment to starting configuration' }).click();
	await expect(status).toHaveText('Reset to tick 0');
	await expect(tick(page)).toHaveText('0');
});

test('AC4/AC5: keyboard focus moves to the heading and returns to Enter EMERGENCE', async ({ page }) => {
	await page.goto('/');
	const enter = page.getByRole('button', { name: 'Enter EMERGENCE prototype' });

	await page.evaluate(() => document.body.focus());
	await page.keyboard.press('Tab');
	await expect(enter).toBeFocused();
	await page.keyboard.press('Enter');

	const heading = page.getByRole('heading', { level: 1, name: '01 EMERGENCE' });
	await expect(heading).toBeVisible();
	await expect(heading).toBeFocused();

	// Representative focus-ring hook: the Back control precedes the heading.
	const ring = page.getByTestId('focus-ring');
	await page.keyboard.press('Shift+Tab');
	await expect(ring).toBeFocused();
	const outline = await ring.evaluate(el => {
		const style = getComputedStyle(el);
		return { width: style.outlineWidth, style: style.outlineStyle, colour: style.outlineColor };
	});
	expect(outline).toEqual({ width: '2px', style: 'solid', colour: 'rgb(126, 230, 220)' });

	// Keyboard-activate Back.
	await page.keyboard.press('Enter');
	await expect(enter).toBeFocused();
});

test('AC5: semantic 3×3 matrix, nine native selects and non-colour entity geometry', async ({ page }) => {
	await enterEmergence(page);

	const table = page.getByRole('table');
	await expect(table).toBeVisible();
	await expect(table.locator('caption')).toContainText('rows act on columns');
	await expect(table.locator('th[scope="col"]')).toHaveCount(3);
	await expect(table.locator('th[scope="row"]')).toHaveCount(3);
	await expect(table.locator('select')).toHaveCount(9);

	for (const acting of KINDS) {
		for (const target of KINDS) {
			const select = page.getByRole('combobox', { name: `${acting.label} acting on ${target.label}` });
			await expect(select).toHaveCount(1);
			const options = await select.locator('option').evaluateAll(nodes => nodes.map(n => (n as HTMLOptionElement).value));
			expect(options).toEqual(['seek', 'flee', 'neutral']);
		}
	}

	// Non-colour identity: actual Three.js geometry per kind in the live scene.
	const geometryCounts = await page.evaluate(() => {
		const scene = (window as unknown as { __motifScene?: { traverse: (cb: (o: unknown) => void) => void } })
			.__motifScene;
		const counts: Record<string, number> = {};
		scene?.traverse((object) => {
			const mesh = object as { isMesh?: boolean; name?: string; geometry?: { type: string } };
			if (mesh.isMesh && mesh.name?.startsWith('entity-') && mesh.geometry) {
				counts[mesh.geometry.type] = (counts[mesh.geometry.type] ?? 0) + 1;
			}
		});
		return counts;
	});
	for (const kind of KINDS) {
		expect(geometryCounts[kind.geometry]).toBe(kind.count);
	}

	// The configured camera must frame every in-bounds entity (no edge-on view)
	// at desktop and mobile viewport sizes.
	const projectAt = async (width: number, height: number) => {
		await page.setViewportSize({ width, height });
		await page.waitForTimeout(250);
		return page.evaluate(() => {
		const hooks = window as unknown as {
			__motifScene?: { traverse: (cb: (o: unknown) => void) => void };
			__motifCamera?: {
				position: { y: number };
				updateMatrixWorld: () => void;
				projectionMatrix: unknown;
				matrixWorldInverse: unknown;
			};
		};
		const scene = hooks.__motifScene;
		const camera = hooks.__motifCamera;
		if (!scene || !camera) return null;
		camera.updateMatrixWorld();
		const offscreen: { name: string; x: number; y: number; z: number }[] = [];
		scene.traverse((object) => {
			const mesh = object as {
				isMesh?: boolean;
				name?: string;
				position?: {
					x: number;
					y: number;
					z: number;
					clone: () => {
						project: (camera: unknown) => { x: number; y: number; z: number };
					};
				};
			};
			if (mesh.isMesh && mesh.name?.startsWith('entity-') && mesh.position) {
				const v = mesh.position.clone().project(camera);
				if (Math.abs(v.x) > 1 || Math.abs(v.y) > 1 || v.z < -1 || v.z > 1) {
					offscreen.push({ name: mesh.name, x: v.x, y: v.y, z: v.z });
				}
			}
		});
			return { cameraY: camera.position.y, offscreen };
		});
	};
	const projections = [await projectAt(1280, 900), await projectAt(375, 800)];
	await page.setViewportSize({ width: 1280, height: 900 });
	for (const projection of projections) {
		expect(projection).not.toBeNull();
		expect(projection!.cameraY).toBeGreaterThan(0);
		expect(projection!.offscreen).toEqual([]);
	}

	// DOM legend identifies each kind by name and shape.
	const legend = page.locator('.legend');
	for (const kind of KINDS) {
		await expect(legend).toContainText(kind.label);
		await expect(legend.locator(`.legend-kind`).filter({ hasText: kind.label }).locator('svg')).toHaveCount(1);
	}
	await expect(legend).toContainText('octahedron');
	await expect(legend).toContainText('tetrahedron');
	await expect(legend).toContainText('torus ring');
});

test('AC6: CSP headers, meta policy and WebGL baseline', async ({ page }, testInfo) => {
	const { consoleErrors, pageErrors } = await collectPageErrors(page);

	const response = await page.goto('/');
	expect(response).not.toBeNull();

	const headers = response!.headers();
	expect(headers['x-content-type-options']).toBe('nosniff');
	const headerCsp = headers['content-security-policy'] ?? '';
	expect(headerCsp).toContain("default-src 'self'");
	expect(headerCsp).toContain("script-src 'self'");
	expect(headerCsp).toContain("object-src 'none'");

	const metaCsp = await page
		.locator('meta[http-equiv="Content-Security-Policy"]')
		.getAttribute('content');
	expect(metaCsp).toBeTruthy();
	expect(metaCsp).toContain("script-src 'self'");
	expect(metaCsp).not.toContain('frame-ancestors');
	expect(headerCsp).toContain("frame-ancestors 'none'");

	if (testInfo.project.name === 'preview') {
		expect(headerCsp).not.toContain("'unsafe-inline'");
		expect(headerCsp).not.toContain("'unsafe-eval'");
		expect(metaCsp).not.toContain("'unsafe-inline'");
	} else {
		expect(headerCsp).toContain("'unsafe-inline'");
	}

	await page.getByRole('button', { name: 'Enter EMERGENCE prototype' }).click();
	await expect(page.locator('canvas')).toBeVisible();
	const hasContext = await page.evaluate(() => {
		const canvas = document.querySelector('canvas');
		if (!canvas) return false;
		return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
	});
	expect(hasContext).toBe(true);
	await expect(page.getByTestId('webgl-fallback')).toBeHidden();

	expect(await cspViolations(page)).toEqual([]);
	expect(pageErrors).toEqual([]);
	expect(consoleErrors).toEqual([]);
});
