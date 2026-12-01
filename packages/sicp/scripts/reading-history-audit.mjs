import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
const root = new URL("../", import.meta.url);
const labels = {
	chromium: "Chromium",
	firefox: "Firefox",
	safari: "Safari (native)",
};
export const readingHistoryReports = Object.entries(labels).map(
	([key, label]) => {
		const path = new URL(`reading-history-verification-${key}.json`, root);
		const run = existsSync(path)
			? JSON.parse(readFileSync(path, "utf8"))
			: null;
		const current =
			!!run &&
			Object.entries(run.sources).every(
				([file, digest]) =>
					existsSync(new URL(file, root)) &&
					createHash("sha256")
						.update(readFileSync(new URL(file, root)))
						.digest("hex") === digest,
			);
		const rows = ["standalone", "integrated"].flatMap((mode) =>
			["", "#foreword"].map((fragment) => {
				const r = run?.results.find(
					(r) =>
						r.mode.replace("-anchor", "") === mode &&
						(r.fragment ??
							(r.expectedUrl?.endsWith("#foreword") ? "#foreword" : "")) ===
							fragment,
				);
				const passed =
					!!r &&
					r.passed &&
					r.homeVisited &&
					r.actualUrl === r.expectedUrl &&
					r.before > 1000 &&
					Math.abs(r.after - r.before) < 3;
				return {
					mode,
					fragment,
					record: r ?? null,
					status: !r
						? "not tested"
						: !current
							? "stale"
							: passed
								? "passed"
								: "failed",
				};
			}),
		);
		return { label, run, current, rows };
	},
);
const interruptionPath = new URL(
	"reading-history-interrupted-safari.json",
	root,
);
export const readingHistoryInterruption = existsSync(interruptionPath)
	? JSON.parse(readFileSync(interruptionPath, "utf8"))
	: null;
const removalInterruptionPath = new URL("reading-history-removal-interrupted-safari.json", root);
export const readingHistoryRemovalInterruption = existsSync(removalInterruptionPath) ? JSON.parse(readFileSync(removalInterruptionPath, "utf8")) : null;
export const readingHistorySummary = `${readingHistoryReports.flatMap((r) => r.rows).filter((r) => r.status === "passed").length}/12 scenarios passed`;
export const readingHistoryAudit = `## TP Books button and reading history

${readingHistorySummary}. These are targeted navigation checks, separate from the Scheme execution campaigns.

The test opens the Foreword, scrolls its reading panel to 1,400 px, activates the TP Books toolbar link and waits for the collection's introduction. One browser Back action must restore the complete SICP URL and the reading position. Each browser is checked both after a direct launch with \`pnpm dev:sicp\` and in the book embedded in TP Books, with and without the heading fragment \`#foreword\`.

The anchor is at the top of the page: returning to it instead of the saved 1,400 px would fail. The tolerance is less than 3 px; recorded values are shown below. Chromium and Firefox additionally check that wheel scrolling remains possible after restoration. Safari also checks that reading can continue: after confirming restoration for one second, it sends a native WebDriver wheel action and records the new position. A temporary 1 px element is then appended to the rendered content to trigger a later layout change. The position must stay at the newly chosen location, within 3 px, rather than returning to the saved position. The temporary element is removed after the check. Each Safari scenario uses a fresh WebDriver session: reused sessions had reported a completed wheel command without delivering any wheel event, so those attempts are not treated as successful scrolling checks. Safari is Apple's native browser, not Playwright WebKit; its test activates the actual link with \`click()\` and uses WebDriver's Back command.

${readingHistoryReports.map((r) => `- ${r.label}: ${r.run ? `version ${r.run.version}; checked ${r.run.checkedAt}; ${r.run.completed}/${r.run.requested} cases recorded; book source hashes ${r.current ? "match" : "have changed"}.` : "not recorded."}`).join("\n")}

| Browser | Launch | URL fragment | TP Books reached | Before (px) | After Back (px) | Result |
| --- | --- | --- | --- | ---: | ---: | --- |
${readingHistoryReports.flatMap((r) => r.rows.map((row) => `| ${r.label} | ${row.mode === "standalone" ? "Direct (dev:sicp)" : "From TP Books"} | ${row.fragment || "none"} | ${row.record?.homeVisited ? "yes" : "not verified"} | ${row.record?.before ?? "—"} | ${row.record?.after ?? "—"} | ${row.status} |`)).join("\n")}

${readingHistoryInterruption ? `An earlier Safari evidence-collection run completed ${readingHistoryInterruption.completed}/4 cases before WebDriver lost its window (no such window). That interrupted record is retained in the download; the table above uses the subsequent recorded run and does not infer a result for the interrupted case.` : ""}

${readingHistoryRemovalInterruption ? "A verification attempt after removing the local helpers recorded three successful Safari cases, then timed out while returning to the integrated anchored page. This partial record is retained separately in the download. The subsequent test waits for initial anchor alignment before simulating reader input and allows up to 60 seconds for its conditions; only the latest complete campaign is used in the tables." : ""}

### Safari: scrolling after Back

| Launch | URL fragment | After Back (px) | After wheel input (px) | After later layout change (px) | Continued reading |
| --- | --- | ---: | ---: | ---: | --- |
${readingHistoryReports
	.filter((r) => r.run?.browser === "safari")
	.flatMap((r) =>
		r.rows.map(
			(row) =>
				`| ${row.mode === "standalone" ? "Direct (dev:sicp)" : "From TP Books"} | ${row.fragment || "none"} | ${row.record?.after ?? "—"} | ${row.record?.resumedAfterInput ?? "—"} | ${row.record?.resumedAfterLayout ?? "—"} | ${!r.current ? "stale" : row.record?.continued === true ? "passed" : row.record?.continued === false ? "failed" : "not tested"} |`,
		),
	)
	.join("\n")}

This uses native wheel input after Back, not a synthetic wheel event or a programmatic change of scroll position. The fixed initial reading position is test setup only. A return to the original 1,400 px after the wheel gesture or layout change fails the check.

### Corrections and scope

The original root-relative toolbar link opened SICP itself in standalone development. The collection is now served at \`/tp-books/\` on that same development server, independently of its chosen port. In the integrated site, the toolbar returns to the parent collection directory, preserving a deployment prefix.

Browser Back originally restored the URL but lost the reading panel's scroll position when the document was reloaded. The multi-pages component now saves that position in the existing history entry before leaving, without adding an extra entry. The former SICP helper and TP Books bootstrap have been removed: neither site installs a separate restoration handler. Restoration waits for asynchronous rendering and yields immediately to reader input. An explicit scroll-restoration signal stops initial fragment tracking, so an anchor cannot pull the reader back to the heading.

These checks cover this toolbar round trip on the Foreword at a fixed reading position. They do not establish restoration for every book page, changed viewport size, open exercise editor or arbitrary interactive state. The saved hashes cover the book's navigation script, both entry HTML files, the navbar, and the common component's history utilities, Markdown shell and built entry point; the complete records and test methods are included in the downloadable report below. Earlier execution campaigns are preserved and have not been rerun by these navigation checks.

### Reproduce the navigation checks

From \`packages/home\`, with both sites running, use their actual addresses:

\`SICP_URL=http://127.0.0.1:4340/ BOOK_URL=http://127.0.0.1:4341/sicp/ pnpm verify:history\`

For Safari, enable remote automation and start safaridriver, then run:

\`SAFARI_DRIVER_URL=http://127.0.0.1:4445 SICP_URL=http://127.0.0.1:4340/ BOOK_URL=http://127.0.0.1:4341/sicp/ pnpm verify:history:safari\`

Run \`pnpm --filter @tp/book-home prepare:docs\` to republish the recorded results. Generating the audit alone does not execute the checks.
`;
