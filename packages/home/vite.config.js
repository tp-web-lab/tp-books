import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";

export default defineConfig(({ isPreview }) => {
	const runtime = fileURLToPath(
		new URL(
			"./node_modules/@tp/tp-components/dist/tp-loader.js",
			import.meta.url,
		),
	);
	if (!isPreview && !existsSync(runtime))
		throw new Error("Build tp-components and run pnpm install first.");
	const port = Number(process.env.PORT ?? 4341);
	const open = process.env.OPEN_BROWSER !== "0";
	return {
		base: "./",
		appType: "mpa",
		server: { host: "127.0.0.1", port, open },
		preview: { host: "127.0.0.1", port, open },
		plugins: !isPreview
			? [
					{
						name: "book-directory-index",
						configureServer(server) {
							server.middlewares.use((req, _res, next) => {
								if (["/optique-geometrique/", "/sicp/", "/sicp-py/", "/sicp-js/"].includes(req.url?.split("?")[0])) {
									req.url = req.url.replace(/\/(?=\?|$)/, "/index.html");
								}
								next();
							});
						},
					},
					viteStaticCopy({
						targets: [
 { src: "../optique-geometrique/dist/**/*", dest: "optique-geometrique", rename: {stripBase:2} },
{ src: "../sicp-js/dist/**/*", dest: "sicp-js", rename: {stripBase:2} },
							{
								src: "node_modules/@tp/tp-components/dist/**/*",
								dest: "@tp/tp-components",
								rename: { stripBase: 4 },
							},
                            {
                                src: "../sicp-py/dist/**/*",
                                dest: "sicp-py",
                                rename: { stripBase: 2 },
                            },
							{
								src: "../sicp/dist/**/*",
								dest: "sicp",
								rename: { stripBase: 2 },
							},
						],
					}),
				]
			: [],
	};
});
