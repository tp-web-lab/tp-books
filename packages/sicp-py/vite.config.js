import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";

export default defineConfig(({ isPreview, command }) => {
	const runtime = fileURLToPath(
		new URL(
			"./node_modules/@tp/tp-components/dist/tp-loader.js",
			import.meta.url,
		),
	);
	if (!isPreview && !existsSync(runtime))
		throw new Error("Build tp-components and run pnpm install first.");
	const port = Number(process.env.PORT ?? 4343);
	const open = process.env.OPEN_BROWSER !== "0";
	return {
		base: "./",
		appType: "mpa",
		server: { host: "127.0.0.1", port, open },
		preview: { host: "127.0.0.1", port, open },
		plugins: !isPreview
			? [
					...(command === "serve"
						? [
								{
									name: "standalone-books-home",
									transformIndexHtml() {
										return [
											{
												tag: "meta",
												attrs: { name: "tp-books-home", content: "/tp-books/" },
												injectTo: "head",
											},
										];
									},
									configureServer(server) {
										server.middlewares.use((req, _res, next) => {
											if (
												req.url?.split("?")[0] === "/tp-books/" ||
												req.url?.split("?")[0] === "/tp-books/sicp-py/"
											) {
												req.url = req.url.replace(/\/(?=\?|$)/, "/index.html");
											}
											next();
										});
									},
								},
							]
						: []),
					viteStaticCopy({
						targets: [
							{
								src: "node_modules/@tp/tp-components/dist/**/*",
								dest: "@tp/tp-components",
								rename: { stripBase: 4 },
							},
							...(command === "serve"
								? [
										{
											src: "../home/dist/**/*",
											dest: "tp-books",
											rename: { stripBase: 2 },
										},
									]
								: []),
						],
					}),
				]
			: [],
	};
});
