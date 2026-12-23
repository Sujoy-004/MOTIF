/**
 * MOTIF — vite-plugin-csp-meta (local implementation)
 * Injects the Content-Security-Policy as a <meta> tag into index.html for
 * development and production builds.
 *
 * The policy itself lives in vite.config.ts (DEV_HEADERS / PROD_HEADERS);
 * this plugin only mirrors it into the built HTML so the static build carries
 * its policy even when served without HTTP headers.
 */
// frame-ancestors is intentionally omitted: browsers ignore it in a <meta>
// policy (it is header-only) and log a console error when it is present.
const DEV_POLICY = [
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
].join('; ');

const PROD_POLICY = [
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
].join('; ');

/** @type {import('vite').Plugin} */
export default function vitePluginCspMeta() {
	return {
		name: 'vite-plugin-csp-meta',
		// Vite 8 signature: transformIndexHtml(html, ctx)
		transformIndexHtml(html, ctx) {
			const file = `${ctx.filename ?? ''}${ctx.path ?? ''}`.replace(/\\/g, '/');
			if (!file.endsWith('index.html')) return;

			// ctx.server exists only while serving (dev); builds get the strict policy.
			const policy = ctx.server ? DEV_POLICY : PROD_POLICY;
			const metaTag = `<meta http-equiv="Content-Security-Policy" content="${policy}" />`;
			return html.replace(/<\/head>/i, `\t${metaTag}\n</head>`);
		},
	};
}
