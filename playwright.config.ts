//
// MOTIF Playwright configuration
//
// Runs the smoke test against both the development server (5173) and the
// production preview build (4173). `npm.cmd run test:smoke` builds first,
// so the preview server always serves the current bundle.
//
import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: './tests',
	testMatch: /\.spec\.ts$/,
	fullyParallel: false,
	workers: 1,
	timeout: 180_000,
	expect: { timeout: 15_000 },
	reporter: [['list']],
	use: {
		headless: true,
	},
	projects: [
		{
			name: 'preview',
			use: { baseURL: 'http://127.0.0.1:4173' },
		},
		{
			name: 'dev',
			use: { baseURL: 'http://127.0.0.1:5173' },
		},
	],
	webServer: [
		{
			command: 'npm.cmd run dev',
			url: 'http://127.0.0.1:5173',
			reuseExistingServer: false,
			timeout: 180_000,
		},
		{
			command: 'npm.cmd run preview',
			url: 'http://127.0.0.1:4173',
			reuseExistingServer: false,
			timeout: 180_000,
		},
	],
});
