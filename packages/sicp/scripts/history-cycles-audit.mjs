import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
const root = new URL("../", import.meta.url);
const load = (name) => {
	const path = new URL(name, root);
	return existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : null;
};
export const historyCyclesBeforeFix = load(
	"history-cycles-before-fix-chromium.json",
);
export const historyCyclesReports = ["chromium", "firefox", "safari"].map(
	(browser) => {
		const run = load(`history-cycles-verification-${browser}.json`);
		const current =
			!!run &&
			Object.entries(run.sources).every(
				([file, hash]) =>
					existsSync(new URL(file, root)) &&
					createHash("sha256")
						.update(readFileSync(new URL(file, root)))
						.digest("hex") === hash,
			);
		return { browser, current, run };
	},
);
const passed = historyCyclesReports.flatMap((r) =>
	r.current
		? (r.run?.results ?? []).flatMap((c) => c.steps.filter((s) => s.passed))
		: [],
).length;
export const historyCyclesSummary = `${passed}/84 Back/Forward transitions passed`;
export const historyCyclesAudit = `## Repeated Back and Forward between SICP and TP Books

${historyCyclesSummary}. Twelve scenarios cover Chromium, Firefox and native Safari, direct SICP development and the integrated book, with and without the Foreword anchor. Each scenario stays in the same browser tab and history: three Back/Forward cycles followed by a final Back (four Back and three Forward actions).

The comparison checks the complete URL, including its anchor, and the latest reading position on **both** sites. SICP positions progress through 1,400, 1,700, 1,100 and 1,900 px; TP Books positions through 120, 220 and 160 px. These changes ensure that an old saved position cannot accidentally pass a later check. Positions are set programmatically after a synthetic wheel event cancels restoration; this is deterministic test setup, not evidence of native wheel delivery. Browser Back and Forward commands perform the actual navigation. Each measurement waits for restoration and checks again after 600 ms, with a tolerance below 3 px. Safari uses Apple's safaridriver, not Playwright WebKit, with a fresh session per scenario but no session reset between its seven transitions. Native wheel resumption is tested separately in the preceding section.

| Browser | Version | Launch | SICP anchor | Back | Forward | Result |
| --- | --- | --- | --- | ---: | ---: | --- |
${historyCyclesReports
	.flatMap((r) =>
		["standalone", "integrated"].flatMap((mode) =>
			["", "#foreword"].map((fragment) => {
				const c = r.run?.results.find(
					(c) => c.mode === mode && c.fragment === fragment,
				);
				const n = (action) =>
					c?.steps.filter((s) => s.action === action && s.passed).length ?? 0;
				return `| ${r.browser} | ${r.run?.version ?? "—"} | ${mode} | ${fragment || "none"} | ${n("back")}/4 | ${n("forward")}/3 | ${!c ? "not tested" : !r.current ? "stale" : c.passed ? "passed" : "failed"} |`;
			}),
		),
	)
	.join("\n")}

${historyCyclesReports.map((r) => `- ${r.browser}: ${r.run?.checkedAt ?? "not run"}; navigation source hashes ${r.current ? "match" : "missing or changed"}.`).join("\n")}

### Repeated-navigation correction

The initial Chromium campaign failed in all four scenarios on the first Forward: SICP returned correctly, but TP Books returned to 0 px instead of 120 px. The prior implementation saved only when the book toolbar link was clicked. Restoration is now provided entirely by tp-markdown-multi-pages in both sites. The SICP-specific helper, its invocation in book-navigation.js and the TP Books bootstrap script have been removed. The common component saves the outgoing position on pagehide and restores both internal and cross-document history, without adding history entries. This recorded campaign runs after removing those local workarounds and rebuilding both sites from the updated library. The earlier failing record is retained in the downloadable data.

An initial Firefox test attempt encountered an execution-context change while polling during navigation. The polling now retries that transient browser error; other errors still fail the scenario. This was a test synchronization problem, not a successful navigation measurement.

The scope remains the Foreword and the collection introduction at the tested viewport. These checks do not establish preservation of exercise editor state, every book page, or changed viewport sizes. Expected and actual URLs and positions for every transition are included in the downloadable report.

From packages/home, with both servers and safaridriver running, reproduce using:

\`SICP_URL=http://127.0.0.1:4352/ BOOK_URL=http://127.0.0.1:4347/sicp/ SAFARI_DRIVER_URL=http://127.0.0.1:4445 pnpm verify:history:cycles\`

Use HISTORY_BROWSERS=chromium,firefox or HISTORY_BROWSERS=safari to restrict the run. Then run \`pnpm --filter @tp/book-home prepare:docs\` to regenerate this audit from the measurements.
`;
