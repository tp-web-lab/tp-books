import { firefox } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { startVerificationGuard } from "./browser-verification-guard.mjs";
import { runInterpreterUi } from "./run-interpreter-ui.mjs";
import { compareResult } from "./compare-results.mjs";
const root = new URL("../", import.meta.url),
	guard = startVerificationGuard();
const all = JSON.parse(readFileSync(new URL("examples.json", root))),
	items = all.filter((e) => e.page === "32-5-5-compilation.md");
const base = process.env.BOOK_URL || "http://127.0.0.1:4346/";
const browser = await firefox.launch(),
	page = await browser.newPage(),
	results = [],
	startedAt = new Date().toISOString();
try {
	if (process.env.SICP_NAVIGATION_ONLY === "1")
		for (const name of [...new Set(all.map((e) => e.page))]) {
			await page.goto(base + "#/" + name);
			await page
				.locator("#" + all.find((e) => e.page === name).id)
				.waitFor({ state: "attached" });
		}
	await page.goto(base + "#/32-5-5-compilation.md");
	for (let round = 1; round <= 2; round++)
		for (const item of items) {
			console.log("Running", round, item.id);
			const start = performance.now();
			let result;
			try {
				result = await runInterpreterUi(page, item, { timeout: 60000 });
				result = { ...result, ...compareResult(item, result) };
				if (!result.sourceMatches || !result.queryMatches || result.shadow)
					result.status = "error";
			} catch (error) {
				result = { status: "error", error: String(error.message ?? error) };
			}
			results.push({
				id: item.id,
				round,
				...result,
				expected: item.expected,
				signature: createHash("sha256")
					.update(item.program + "\n" + item.query)
					.digest("hex"),
				milliseconds: Math.round(performance.now() - start),
			});
			console.log(round, item.id, result.status, result.executionMilliseconds);
			if (["error", "different"].includes(result.status))
				throw Error(result.error || "Regression failed");
		}
} finally {
	writeFileSync(
		new URL("firefox-ui-regression.json", root),
		JSON.stringify(
			{
				startedAt,
				finishedAt: new Date().toISOString(),
				browser: "Firefox",
				version: browser.version(),
				input: "Run (scheduled click)",
				navigated: process.env.SICP_NAVIGATION_ONLY === "1",
				requested: items.length * 2,
				completed: results.length,
				environment: guard.snapshot(),
				results,
			},
			null,
			2,
		) + "\n",
	);
	try {
		await browser.close();
	} finally {
		guard.stop();
	}
}
