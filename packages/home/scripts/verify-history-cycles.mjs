import { chromium, firefox } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { webdriverCommand } from "../../sicp/scripts/browser-verification-guard.mjs";
const root = new URL("../../sicp/", import.meta.url);
const endpoint = process.env.SAFARI_DRIVER_URL || "http://127.0.0.1:4445";
const sources = () =>
	Object.fromEntries(
		[
			"src/book-navigation.js",
			"index.html",
			"public/docs/navbar.md",
			"../home/index.html",
			"../../../tp-components/src/utilities/multi-pages-reading-history.ts",
			"../../../tp-components/src/utilities/document-history.ts",
			"../../../tp-components/src/components/markdown-multi-pages/markdown-multi-pages.ts",
			"../../../tp-components/dist/components/markdown-multi-pages/markdown-multi-pages.js",
		].map((f) => [
			f,
			createHash("sha256")
				.update(readFileSync(new URL(f, root)))
				.digest("hex"),
		]),
	);
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
for (const name of (
	process.env.HISTORY_BROWSERS || "chromium,firefox,safari"
).split(",")) {
	const results = [];
	let version = "unknown";
	const browser =
		name === "safari" ? null : await { chromium, firefox }[name].launch();
	try {
		for (const [mode, base] of [
			["standalone", process.env.SICP_URL || "http://127.0.0.1:4352/"],
			["integrated", process.env.BOOK_URL || "http://127.0.0.1:4347/sicp/"],
		])
			for (const fragment of ["", "#foreword"]) {
				const steps = [];
				let api;
				if (browser) {
					const page = await browser.newPage({
						viewport: { width: 1100, height: 600 },
					});
					version = browser.version();
					page.setDefaultTimeout(20000);
					api = {
						read: (script, args = []) =>
							page.evaluate(
								({ script, args }) => new Function(script).apply(null, args),
								{ script, args },
							),
						go: (url) => page.goto(url),
						back: () => page.goBack(),
						forward: () => page.goForward(),
						click: () => page.locator("tp-button[data-books-home]").click(),
						close: () => page.close(),
					};
				} else {
					const c = (p, d) =>
						webdriverCommand(endpoint + p, d, { timeoutMilliseconds: 25000 });
					const session = await c("/session", {
						capabilities: { alwaysMatch: { browserName: "safari" } },
					});
					version = session.capabilities.browserVersion;
					const p = "/session/" + session.sessionId;
					await c(p + "/window/rect", { width: 1100, height: 600 });
					api = {
						read: (script, args = []) =>
							c(p + "/execute/sync", { script, args }),
						go: (url) => c(p + "/url", { url }),
						back: () => c(p + "/back", {}),
						forward: () => c(p + "/forward", {}),
						click: () =>
							c(p + "/execute/sync", {
								script:
									'document.querySelector("tp-button[data-books-home] a").click();',
								args: [],
							}),
						close: () =>
							webdriverCommand(endpoint + p, null, {
								method: "DELETE",
								timeoutMilliseconds: 5000,
							}),
					};
				}
				const wait = async (script, args = []) => {
					const end = Date.now() + 20000;
					while (Date.now() < end) {
						try {
							if (await api.read(script, args)) return;
						} catch (error) {
							if (
								!/Execution context was destroyed|Cannot find context/.test(
									error.message,
								)
							)
								throw error;
						}
						await delay(100);
					}
					throw Error("Timed out: " + script);
				};
				const setPosition = async (value) => {
					await api.read(
						'const el=document.querySelector("main");el.dispatchEvent(new Event("wheel"));el.scrollTop=Math.min(arguments[0],el.scrollHeight-el.clientHeight-5);',
						[value],
					);
					await delay(300);
					const top = await api.read(
						'return document.querySelector("main").scrollTop;',
					);
					if (top < 50) throw Error("Page was not scrollable");
					return top;
				};
				const assertPosition = async (action, url, top) => {
					await api[action]();
					await wait(
						'return location.href===arguments[0] && !!document.querySelector("main h1");',
						[url],
					);
					let stable = true;
					try {
						await wait(
							'return Math.abs(document.querySelector("main").scrollTop-arguments[0])<3;',
							[top],
						);
					} catch {
						stable = false;
					}
					await delay(600);
					const actual = await api.read(
						'return {url:location.href,top:document.querySelector("main").scrollTop};',
					);
					const step = {
						action,
						expectedUrl: url,
						actualUrl: actual.url,
						expectedTop: top,
						actualTop: actual.top,
						passed:
							stable && url === actual.url && Math.abs(actual.top - top) < 3,
					};
					steps.push(step);
					if (!step.passed)
						throw Error("Reading position did not survive " + action);
				};
				let error = null;
				try {
					const url = base + "#/01-foreword.md" + fragment;
					await api.go(url);
					await wait(
						'return document.querySelector("main h1")?.textContent.includes("Foreword") && document.querySelector("main").scrollHeight>2200;',
					);
					await delay(800);
					let bookTop = await setPosition(1400);
					await api.click();
					await wait(
						'return document.querySelector("main h1")?.textContent==="TP Books";',
					);
					const homeUrl = await api.read("return location.href;");
					await delay(500);
					let homeTop = await setPosition(120);
					for (let cycle = 0; cycle < 3; cycle++) {
						await assertPosition("back", url, bookTop);
						bookTop = await setPosition([1700, 1100, 1900][cycle]);
						await assertPosition("forward", homeUrl, homeTop);
						if (cycle < 2) homeTop = await setPosition([220, 160][cycle]);
					}
					await assertPosition("back", url, bookTop);
				} catch (e) {
					error = e.message;
				} finally {
					await api.close();
				}
				results.push({
					mode,
					fragment,
					steps,
					error,
					passed: !error && steps.length === 7 && steps.every((s) => s.passed),
				});
				console.log(
					name,
					mode,
					fragment || "no anchor",
					JSON.stringify(results.at(-1)),
				);
			}
	} finally {
		if (browser) await browser.close();
		writeFileSync(
			new URL(`history-cycles-verification-${name}.json`, root),
			JSON.stringify(
				{
					checkedAt: new Date().toISOString(),
					browser: name,
					version,
					sources: sources(),
					requested: 4,
					results,
				},
				null,
				2,
			) + "\n",
		);
	}
	if (results.some((r) => !r.passed)) process.exitCode = 1;
}
