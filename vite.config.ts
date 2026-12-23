//
// MOTIF Vite configuration
// Approved pins: Vite 8.4.4, @vitejs/plugin-react 6.3.1
// CSP meta plugin for production security policy.
// No extra deps, no physics, no router, no CSS framework.
// See 02-RESEARCH.md for full architecture context.
//

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import vitePluginCspMeta from './vite-plugin-csp-meta.mjs';

// Vite CSP meta plugin constants (from 02-RESEARCH.md §5)
const DEV_HEADERS = {
	'x-content-type-options': 'nosniff',
	'content-security-policy': [
		"default-src 'self'",
		"script-src 'self' 'unsafe-inline'",
		"style-src 'self' 'unsafe-inline'",
		"img-src 'self' data:",
		"font-src 'self'",
		"connect-src 'self' ws://127.0.0.1:* ws://localhost:*",
		"worker-src 'self' blob:",
		"object-src 'none'",
		"base-uri 'self'",
		"form-action 'none'",
		"frame-ancestors 'none'",
	].join('; '),
};

const PROD_HEADERS = {
	'x-content-type-options': 'nosniff',
	'content-security-policy': [
		"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'",
	].join('; '),
};

// https://vite.dev/config/optimize-deps if needed

export default defineConfig({
	plugins: [react(), vitePluginCspMeta()],
	server: {
		host: '127.0.0.1',
		port: 5173,
		strictPort: true,
		headers: DEV_HEADERS,
	},
	preview: {
		host: '127.0.0.1',
		port: 4173,
		strictPort: true,
		headers: PROD_HEADERS,
	},
	typescript: {
		// Keep Vite/Playwright config out of tsc include (both loaders transpile them)
		// See 02-RESEARCH.md: "Vite/Playwright configs are not in tsc include"
		exclude: ['vite.config.ts', 'playwright.config.ts'],
	},
	// Build target: baseline widely available (chrome111/edge111/firefox114/safari16.4/ios16.4)
	// Do not override — per 02-RESEARCH.md
});