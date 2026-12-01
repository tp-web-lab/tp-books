import { runInterpreterUi } from "./run-interpreter-ui.mjs";
import { startVerificationGuard } from "./browser-verification-guard.mjs";
const guard = startVerificationGuard();
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { chromium, firefox, webkit } from "@playwright/test";
const browserName = process.env.SICP_BROWSER || "chromium";
if (!["chromium", "firefox", "webkit"].includes(browserName))
	throw Error("Unknown browser: " + browserName);
const suffix = browserName === "chromium" ? "" : "-" + browserName;
const tag = process.env.SICP_RUN_TAG ?? "";
if (tag && !/^[a-z0-9-]+$/.test(tag)) throw Error("Invalid run tag");
const reportFile = (name) =>
	name.replace(".json", suffix + (tag ? "-" + tag : "") + ".json");
import { compareResult } from "./compare-results.mjs";
const root = new URL("../", import.meta.url);
const examples = JSON.parse(readFileSync(new URL("examples.json", root)));
const ids = process.env.SICP_IDS?.split(",");
const startedAt = new Date().toISOString();
const runStart = performance.now();
const browser = await { chromium, firefox, webkit }[browserName].launch();
let page = await browser.newPage();
await page.routeWebSocket("**", () => {});
const results =
	ids && existsSync(new URL(reportFile("browser-verification.json"), root))
		? JSON.parse(
				readFileSync(new URL(reportFile("browser-verification.json"), root)),
			)
		: [];
const base = process.env.BOOK_URL ?? "http://127.0.0.1:4340/";
let currentPage;
try {
	for (const item of examples.filter((e) => !ids || ids.includes(e.id))) {
		console.log("Running", item.id);
		if (currentPage !== item.page) {
			await page.goto(base + "#/" + item.page);
			currentPage = item.page;
		}
		const el = page.locator("tp-scheme#" + item.id);
		await el.waitFor({ state: "attached", timeout: 30000 });
		const start = Date.now();
		let timer, result;
		try {
			result = await Promise.race([
				runInterpreterUi(page, item),
				new Promise((_, reject) => {
					timer = setTimeout(
						() => reject(Error("Browser execution exceeded 180000 ms")),
						180000,
					);
				}),
			]);
		} catch (error) {
			result = {
				actual: "",
				error: error.message,
				sourceMatches: false,
				queryMatches: false,
				shadow: false,
			};
			await page.close();
			page = await browser.newPage();
			await page.routeWebSocket("**", () => {});
			currentPage = undefined;
		} finally {
			clearTimeout(timer);
		}
		const comparison = compareResult(item, result);
		if (!result.sourceMatches || !result.queryMatches || result.shadow) {
			comparison.status = "error";
			comparison.reason =
				result.error ??
				"The rendered cell does not preserve its verified source/query or light DOM.";
		}
		const previous = results.findIndex((r) => r.id === item.id);
		if (previous >= 0) results.splice(previous, 1);
		results.push({
			id: item.id,
			checkedAt: new Date().toISOString(),
			runId: startedAt,
			expected: item.expected,
			signature: createHash("sha256")
				.update(item.program + "\n" + item.query)
				.digest("hex"),
			...comparison,
			...result,
			milliseconds: Date.now() - start,
		});
		console.log(
			item.id,
			results.at(-1).status,
			JSON.stringify(result.actual).slice(0, 160),
		);
		results.sort((a, b) => a.id.localeCompare(b.id));
		writeFileSync(
			new URL(reportFile("browser-verification.json"), root),
			JSON.stringify(results, null, 2) + "\n",
		);
	}
	writeFileSync(
		new URL(
			reportFile(
				ids
					? "browser-verification-targeted-run.json"
					: "browser-verification-run.json",
			),
			root,
		),
		JSON.stringify(
			{
				startedAt,
				finishedAt: new Date().toISOString(),
				milliseconds: Math.round(performance.now() - runStart),
				base,
				browser: browserName,
				version: browser.version(),
				input: "Run (scheduled click)",
				environment: guard.snapshot(),
				requested: examples.filter((e) => !ids || ids.includes(e.id)).length,
				completed: results.filter((r) => r.runId === startedAt).length,
				statuses: Object.fromEntries(
					[
						...new Set(
							results.filter((r) => r.runId === startedAt).map((r) => r.status),
						),
					].map((status) => [
						status,
						results.filter((r) => r.runId === startedAt && r.status === status)
							.length,
					]),
				),
			},
			null,
			2,
		) + "\n",
	);
	if (results.some((r) => ["error", "different"].includes(r.status)))
		process.exitCode = 1;
} finally {
	try {
		await browser.close();
	} finally {
		guard.stop();
	}
}
