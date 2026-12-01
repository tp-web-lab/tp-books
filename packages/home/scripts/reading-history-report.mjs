import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const book = new URL("../../sicp/", import.meta.url);
export function writeReadingHistoryReport(browser, version, results) {
	const sources = Object.fromEntries(
		[
			"src/book-navigation.js",
			"index.html",
			"public/docs/navbar.md",
			"../home/index.html",
			"../../../tp-components/src/utilities/multi-pages-reading-history.ts",
			"../../../tp-components/src/utilities/document-history.ts",
			"../../../tp-components/src/components/markdown-multi-pages/markdown-multi-pages.ts",
			"../../../tp-components/dist/components/markdown-multi-pages/markdown-multi-pages.js",
		].map((path) => [
			path,
			createHash("sha256")
				.update(readFileSync(new URL(path, book)))
				.digest("hex"),
		]),
	);
	const report = {
		checkedAt: new Date().toISOString(),
		browser,
		version,
		requested: 4,
		completed: results.length,
		complete: results.length === 4,
		sources,
		method:
			browser === "safari"
				? "Native Safari WebDriver; fresh session per scenario; link.click(); WebDriver Back; native wheel; subsequent layout change"
				: "Playwright; toolbar click; browser Back",
		results,
	};
	writeFileSync(
		new URL(`reading-history-verification-${browser}.json`, book),
		JSON.stringify(report, null, 2) + "\n",
	);
}
