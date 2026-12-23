//
// MOTIF Phase 2 Nyquist validation tests (Node 26 native TypeScript stripping).
//
// Run with: node --test tests/validation.test.ts
//
// Dependency-free contract + behavioral checks for gaps not covered by the
// existing simulation and Playwright smoke suites:
//   - REQ-approved-stack / task 2.1: exact pinned dependencies, lockfile,
//     approved runtime imports only, no network/storage APIs
//   - REQ-five-worlds-sequential / task 2.2: five-world metadata contract
//   - REQ-world01-emergence / AC2: committed 120-tick behavioural difference
//     (mFlee > m0) and determinism; no `Need` state / extra kinds
//   - REQ-security-assurance / task 2.10: CSP meta plugin dev vs prod policies
//   - REQ-working-principles / task 2.11-2.12: README Windows workflow, no CI
//   - REQ-product-identity: tagline and MIT license present
//
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { worldsMetadata } from '../src/worlds.ts';
import { ExperimentEngine } from '../src/simulation/engine.ts';
import {
	DEFAULT_MATRIX,
	DEFAULT_PARAMS,
	DEFAULT_SEED,
	createDefaultEntities,
} from '../src/simulation/defaults.ts';
import { KIND_IDS } from '../src/simulation/types.ts';
import vitePluginCspMeta from '../vite-plugin-csp-meta.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relativePath: string): string => readFileSync(path.join(ROOT, relativePath), 'utf8');

function walk(dir: string): string[] {
	const out: string[] = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) out.push(...walk(full));
		else out.push(full);
	}
	return out;
}

function cloneMatrix<T>(matrix: T): T {
	return JSON.parse(JSON.stringify(matrix)) as T;
}

// -------------------------------------------------------
// REQ-approved-stack / task 2.1 / task 2.12
// -------------------------------------------------------

describe('approved stack and pinned dependency baseline', () => {
	const pkg = JSON.parse(read('package.json')) as {
		scripts: Record<string, string>;
		dependencies: Record<string, string>;
		devDependencies: Record<string, string>;
	};

	const approvedDependencies = {
		react: '19.3.1',
		'react-dom': '19.3.1',
		three: '0.187.0',
		'@react-three/fiber': '9.8.2',
	};
	const approvedDevDependencies = {
		'@playwright/test': '1.66.0',
		'@types/react': '19.3.4',
		'@types/react-dom': '19.3.0',
		'@types/three': '0.187.0',
		'@vitejs/plugin-react': '6.3.1',
		typescript: '7.0.2',
		vite: '8.4.4',
	};

	it('package.json declares exactly the 11 approved pinned packages', () => {
		assert.deepEqual(pkg.dependencies, approvedDependencies);
		assert.deepEqual(pkg.devDependencies, approvedDevDependencies);
		assert.equal(Object.keys(pkg.dependencies).length + Object.keys(pkg.devDependencies).length, 11);
	});

	it('package-lock.json exists and pins the same exact versions', () => {
		assert.equal(existsSync(path.join(ROOT, 'package-lock.json')), true, 'package-lock.json present');
		const lock = JSON.parse(read('package-lock.json')) as {
			lockfileVersion: number;
			packages: Record<string, { version?: string; dependencies?: Record<string, string>; devDependencies?: Record<string, string> }>;
		};
		assert.equal(lock.lockfileVersion, 3);
		const rootPackage = lock.packages[''];
		assert.deepEqual(rootPackage.dependencies, approvedDependencies);
		assert.deepEqual(rootPackage.devDependencies, approvedDevDependencies);
		for (const [name, version] of [...Object.entries(approvedDependencies), ...Object.entries(approvedDevDependencies)]) {
			const entry = lock.packages[`node_modules/${name}`];
			assert.ok(entry, `lockfile entry for ${name}`);
			assert.equal(entry.version, version, `locked version for ${name}`);
		}
	});

	it('required scripts exist and no script invokes PowerShell npm shims', () => {
		for (const script of ['dev', 'build', 'preview', 'typecheck', 'test:unit', 'test:smoke']) {
			assert.equal(typeof pkg.scripts[script], 'string', `script ${script}`);
		}
		assert.match(pkg.scripts.build, /tsc --noEmit/);
		assert.match(pkg.scripts.build, /vite build/);
		assert.match(pkg.scripts.typecheck, /tsc --noEmit/);
		for (const [name, command] of Object.entries(pkg.scripts)) {
			assert.equal(/npm\.ps1|npx\.ps1/.test(command), false, `script ${name} must not use PowerShell shims`);
		}
	});

	it('test:unit targets the simulation test file', () => {
		assert.match(pkg.scripts['test:unit'], /node --test tests\/simulation\.test\.ts/);
	});

	it('tsconfig excludes @types/node and only includes src', () => {
		const tsconfig = JSON.parse(read('tsconfig.json')) as {
			compilerOptions: { types: string[]; strict: boolean; noEmit: boolean };
			include: string[];
		};
		assert.deepEqual(tsconfig.compilerOptions.types, ['vite/client']);
		assert.equal(tsconfig.compilerOptions.strict, true);
		assert.equal(tsconfig.compilerOptions.noEmit, true);
		assert.deepEqual(tsconfig.include, ['src']);
	});

	it('source imports only approved frameworks and local modules', () => {
		const allowedBare = ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'three', '@react-three/fiber'];
		const sourceFiles = walk(path.join(ROOT, 'src')).filter(file => /\.(ts|tsx)$/.test(file));
		assert.ok(sourceFiles.length > 0);
		const importPattern = /(?:import|export)\s+(?:[^'"]*?\s+from\s+)?['"]([^'"]+)['"]/g;
		const specifiers = new Set<string>();
		for (const file of sourceFiles) {
			const text = readFileSync(file, 'utf8');
			for (const match of text.matchAll(importPattern)) {
				const specifier = match[1];
				if (!specifier.startsWith('.') && !specifier.startsWith('/')) specifiers.add(specifier);
			}
		}
		for (const specifier of specifiers) {
			assert.equal(allowedBare.includes(specifier), true, `unapproved runtime import: ${specifier}`);
		}
	});

	it('source contains no network, storage, cookie or telemetry APIs', () => {
		const forbidden = [
			/\bfetch\s*\(/,
			/\bXMLHttpRequest\b/,
			/\bWebSocket\b/,
			/\blocalStorage\b/,
			/\bsessionStorage\b/,
			/\bindexedDB\b/,
			/document\.cookie/,
			/navigator\.sendBeacon/,
			/\bEventSource\b/,
			/caches\.open/,
			/\bgtag\b/,
			/\banalytics\b/,
		];
		const sourceFiles = walk(path.join(ROOT, 'src')).filter(file => /\.(ts|tsx)$/.test(file));
		for (const file of sourceFiles) {
			const text = readFileSync(file, 'utf8');
			for (const pattern of forbidden) {
				assert.equal(pattern.test(text), false, `${path.relative(ROOT, file)} matched ${pattern}`);
			}
		}
	});

	it('simulation core does not use Math.random or wall-clock time', () => {
		const simulationFiles = walk(path.join(ROOT, 'src', 'simulation')).filter(file => file.endsWith('.ts'));
		assert.ok(simulationFiles.length > 0);
		for (const file of simulationFiles) {
			const text = readFileSync(file, 'utf8');
			assert.equal(/Math\.random\s*\(/.test(text), false, `${path.relative(ROOT, file)} uses Math.random`);
			assert.equal(/Date\.now\s*\(|new\s+Date\s*\(/.test(text), false, `${path.relative(ROOT, file)} uses Date`);
		}
	});

	it('no CI workflow configuration exists in Phase 2', () => {
		for (const candidate of ['.github', '.gitlab-ci.yml', '.circleci', 'azure-pipelines.yml', '.travis.yml']) {
			assert.equal(existsSync(path.join(ROOT, candidate)), false, `unexpected CI config: ${candidate}`);
		}
	});
});

// -------------------------------------------------------
// REQ-five-worlds-sequential / task 2.2
// -------------------------------------------------------

describe('five-world metadata contract', () => {
	it('lists exactly five worlds in product order with only EMERGENCE active', () => {
		assert.equal(worldsMetadata.length, 5);
		assert.deepEqual(worldsMetadata.map(world => world.id), ['01', '02', '03', '04', '05']);
		assert.deepEqual(worldsMetadata.map(world => world.title), [
			'01 EMERGENCE',
			'02 SPATIAL',
			'03 ENVIRONMENT',
			'04 TOPOLOGY',
			'05 CONTROL',
		]);
		assert.deepEqual(worldsMetadata.map(world => world.status), [
			'active',
			'coming-soon',
			'coming-soon',
			'coming-soon',
			'coming-soon',
		]);
		for (const world of worldsMetadata) {
			assert.equal(world.description.length > 0, true, `${world.id} has a description`);
		}
	});
});

// -------------------------------------------------------
// REQ-world01-emergence / AC2 literal 120-tick evidence
// -------------------------------------------------------

describe('AC2: matrix edit produces an observable 120-tick behavioural difference', () => {
	function run120(matrix: typeof DEFAULT_MATRIX) {
		const engine = new ExperimentEngine(createDefaultEntities(DEFAULT_SEED), matrix, DEFAULT_SEED, DEFAULT_PARAMS);
		const m0 = engine.getMeanNearestSeekingFleeingDistance();
		for (let i = 0; i < 120; i++) engine.stepWorld();
		return {
			m0,
			m120: engine.getMeanNearestSeekingFleeingDistance(),
			tick: engine.tick,
			snapshot: engine.getSnapshot(),
		};
	}

	it('default Chase/Flee preset has the opposing asymmetric pair', () => {
		assert.equal(DEFAULT_MATRIX.seeking.fleeing, 'seek');
		assert.equal(DEFAULT_MATRIX.fleeing.seeking, 'flee');
	});

	it('Seeking→Fleeing = Flee makes the 120-tick separation grow beyond tick 0', () => {
		const baseline = run120(DEFAULT_MATRIX);
		const fleeMatrix = cloneMatrix(DEFAULT_MATRIX);
		fleeMatrix.seeking.fleeing = 'flee';
		const changed = run120(fleeMatrix);

		assert.equal(baseline.tick, 120);
		assert.equal(changed.tick, 120);
		assert.notEqual(baseline.m0, null);
		assert.notEqual(changed.m0, null);
		assert.equal(changed.m0, baseline.m0, 'starting metric is identical before stepping');
		assert.equal(Number.isFinite(changed.m120 as number), true);
		assert.equal(
			(changed.m120 as number) > (changed.m0 as number),
			true,
			`expected mFlee120 (${changed.m120}) > m0 (${changed.m0})`,
		);
		assert.notEqual(changed.m120, baseline.m120, 'changed rule yields a different 120-tick result');
		assert.equal(Number.isFinite(baseline.m120 as number), true);
	});

	it('the 120-tick run is deterministic under identical inputs', () => {
		const fleeMatrix = cloneMatrix(DEFAULT_MATRIX);
		fleeMatrix.seeking.fleeing = 'flee';
		const first = run120(fleeMatrix);
		const second = run120(fleeMatrix);
		assert.deepEqual(second.snapshot, first.snapshot);
		assert.equal(first.snapshot.x.every(value => Number.isFinite(value)), true);
		assert.equal(first.snapshot.z.every(value => Number.isFinite(value)), true);
	});
});

// -------------------------------------------------------
// Prototype scope boundary: Candidate A only, no Need
// -------------------------------------------------------

describe('Candidate A scope boundary', () => {
	it('exposes exactly three kinds and three relationship states, with no Need state', () => {
		assert.deepEqual(KIND_IDS, ['seeking', 'fleeing', 'neutral']);
		assert.equal(KIND_IDS.length, 3);
		assert.equal(KIND_IDS.includes('need' as never), false);
		const typesSource = read('src/simulation/types.ts');
		assert.equal(/['"]need['"]/i.test(typesSource), false, 'types.ts must not declare a Need state');
		assert.equal(/'need'/.test(read('src/simulation/engine.ts').toLowerCase()), false);
	});

	it('default matrix has exactly nine cells, all in the three approved states', () => {
		const allowedStates = ['seek', 'flee', 'neutral'];
		let cells = 0;
		for (const acting of KIND_IDS) {
			const row = DEFAULT_MATRIX[acting];
			assert.deepEqual(Object.keys(row).sort(), [...KIND_IDS].sort());
			for (const target of KIND_IDS) {
				assert.equal(allowedStates.includes(row[target]), true, `${acting}→${target} state`);
				cells++;
			}
		}
		assert.equal(cells, 9);
	});
});

// -------------------------------------------------------
// REQ-security-assurance / task 2.10: CSP baseline
// -------------------------------------------------------

describe('CSP meta plugin policies', () => {
	const plugin = vitePluginCspMeta();

	it('production policy is strict and contains no unsafe-inline', () => {
		const html = plugin.transformIndexHtml('<!doctype html><html><head></head><body></body></html>', { path: 'index.html' });
		const output = String(html);
		assert.match(output, /<meta http-equiv="Content-Security-Policy"/);
		for (const directive of [
			"default-src 'self'",
			"script-src 'self'",
			"style-src 'self'",
			"img-src 'self'",
			"font-src 'self'",
			"connect-src 'self'",
			"worker-src 'self'",
			"object-src 'none'",
			"base-uri 'self'",
			"form-action 'none'",
		]) {
			assert.equal(output.includes(directive), true, `prod CSP directive: ${directive}`);
		}
		assert.equal(output.includes("'unsafe-inline'"), false, 'prod CSP must not allow unsafe-inline');
		assert.equal(output.includes('frame-ancestors'), false, 'meta CSP must not contain frame-ancestors');
	});

	it('development policy permits Vite inline preamble, styles, websocket and blob workers', () => {
		const html = plugin.transformIndexHtml('<!doctype html><html><head></head><body></body></html>', {
			path: 'index.html',
			server: {},
		});
		const output = String(html);
		assert.match(output, /script-src 'self' 'unsafe-inline'/);
		assert.match(output, /style-src 'self' 'unsafe-inline'/);
		assert.match(output, /connect-src 'self' ws:\/\/127\.0\.0\.1:\* ws:\/\/localhost:\*/);
		assert.match(output, /worker-src 'self' blob:/);
	});

	it('leaves non-index documents untouched', () => {
		assert.equal(plugin.transformIndexHtml('<html></html>', { path: 'other.html' }), undefined);
	});

	it('vite config emits nosniff and a header-only frame-ancestors policy', () => {
		const configSource = read('vite.config.ts');
		assert.match(configSource, /x-content-type-options/);
		assert.match(configSource, /nosniff/);
		assert.match(configSource, /frame-ancestors 'none'/);
	});
});

// -------------------------------------------------------
// REQ-working-principles / tasks 2.11-2.12 / REQ-product-identity
// -------------------------------------------------------

describe('contributor workflow and product identity documentation', () => {
	const readme = read('README.md');

	it('README documents the Windows-first setup and all verified commands', () => {
		assert.match(readme, /## Development setup \(Windows-first\)/);
		assert.match(readme, /Node\.js v26\.14\.0 LTS/);
		assert.match(readme, /npm 11\.21\.3/);
		for (const command of [
			'npm.cmd ci --offline --ignore-scripts',
			'npm.cmd run dev',
			'npm.cmd run typecheck',
			'npm.cmd run test:unit',
			'npm.cmd run build',
			'npm.cmd run preview',
			'npm.cmd run test:smoke',
		]) {
			assert.equal(readme.includes(command), true, `README documents ${command}`);
		}
		assert.match(readme, /There is no CI pipeline in this phase/i);
		assert.match(readme, /not production-ready/i);
	});

	it('README and LICENSE state the product identity and MIT license', () => {
		assert.match(readme, /Create systems\. Experiment with possibilities\. Discover outcomes you never explicitly designed\./);
		assert.match(readme, /MOTIF is an open-source, browser-based interactive 3D experimental game platform/);
		assert.equal(existsSync(path.join(ROOT, 'LICENSE')), true, 'LICENSE exists');
		assert.match(read('LICENSE'), /MIT License/);
	});
});
