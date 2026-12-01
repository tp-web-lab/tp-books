import { historyCyclesAudit, historyCyclesReports, historyCyclesBeforeFix } from "./history-cycles-audit.mjs";
import {
	readingHistoryAudit,
	readingHistoryReports,
	readingHistoryInterruption,
	readingHistoryRemovalInterruption,
} from "./reading-history-audit.mjs";
import { mkdirSync } from "node:fs";
mkdirSync(new URL("../reports/", import.meta.url), { recursive: true });
import { readBrowserRecords } from "./browser-records.mjs";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { executableSolutions } from "./exercises/solutions/index.mjs";
const root = new URL("../", import.meta.url);
const read = (name) => JSON.parse(readFileSync(new URL(name, root), "utf8"));
const optional = (name) =>
	existsSync(new URL(name, root)) ? read(name) : null;
const hash = (s) => createHash("sha256").update(s).digest("hex");
const source = (name) =>
	readFileSync(new URL("public/docs/exercises/" + name, root), "utf8");
const examples = read("examples.json");
const seconds = (n) => (Number.isFinite(n) ? (n / 1000).toFixed(3) : "—");
const esc = (s) =>
	String(s ?? "")
		.replaceAll("|", "\\|")
		.replaceAll("\n", "<br>");
const kinds = [
	["Examples", "browser-verification", examples.length],
	[
		"Solutions",
		"solution-browser-verification",
		Object.keys(executableSolutions).length,
	],
];
const browsers = [
	["Chromium", ""],
	["Firefox", "-firefox"],
	["Safari", "-safari"],
];
const reports = [];
for (const [browser, suffix] of browsers)
	for (const [kind, prefix, total] of kinds) {
		const run =
			optional(prefix + "-run" + suffix + ".json") ??
			optional(prefix + "-targeted-run" + suffix + ".json");
		const candidateFollowUp =
			optional(prefix + "-run" + suffix + "-targeted.json") ??
			optional(prefix + "-targeted-run" + suffix + ".json");
		const followUpRun =
			candidateFollowUp &&
			(!run ||
				Date.parse(candidateFollowUp.startedAt) > Date.parse(run.startedAt))
				? candidateFollowUp
				: null;
		const records = readBrowserRecords(root, prefix, suffix);
		const rows = records.map((r) => {
			let current = false;
			if (kind === "Examples") {
				const e = examples.find((e) => e.id === r.id);
				current =
					!!e &&
					r.expected === e.expected &&
					r.signature === hash(e.program + "\n" + e.query);
			} else {
				const item = executableSolutions[r.number];
				if (item) {
					const reference = item.reference
						? source("reference-" + item.reference + ".scm")
						: "";
					current =
						r.expected === item.expected &&
						r.signature ===
							hash(
								reference +
									"\n" +
									item.code +
									"\n(define (run-exercise)\n" +
									item.query +
									"\n)",
							) &&
						r.sourceSignature ===
							hash(
								reference +
									"\n" +
									source(
										"exercise-" +
											item.number.replace(".", "-") +
											".solution.scm",
									),
							);
				}
			}
			return { ...r, current };
		});
		rows.sort((a, b) =>
			String(a.id ?? a.number).localeCompare(
				String(b.id ?? b.number),
				undefined,
				{ numeric: true },
			),
		);
		const current = rows.filter((r) => r.current);
		const failed = current.filter((r) =>
			kind === "Examples"
				? ["error", "different"].includes(r.status)
				: !r.passed,
		);
		const successful = current.filter((r) =>
			kind === "Examples"
				? [
						"passed",
						"equivalent",
						"exercise-result",
						"expected-error",
					].includes(r.status)
				: r.passed,
		);
		const complete =
			!!run &&
			run.completed === total &&
			rows.length === total &&
			current.length === total &&
			rows.every((r) => r.runId === run.startedAt);
		const times = current
			.map((r) => r.executionMilliseconds)
			.filter(Number.isFinite)
			.sort((a, b) => a - b);
		const median = times.length
			? (times[Math.floor((times.length - 1) / 2)] +
					times[Math.floor(times.length / 2)]) /
				2
			: null;
		reports.push({
			browser,
			kind,
			total,
			run,
			followUpRun,
			complete,
			rows,
			verified: current.length,
			successful: successful.length,
			failed: failed.length,
			median,
			max: times.at(-1),
			sum: times.reduce((s, n) => s + n, 0),
			timed: times.length,
		});
	}
const availability = optional("safari-verification-availability.json");
const safariTiming = optional("safari-timing-observations.json");
const incidents = optional("browser-incident-diagnosis.json");
const safariGuarded = optional(
	"solution-browser-verification-safari-targeted.json",
);
const safariGuardedRun = optional(
	"solution-browser-verification-run-safari-targeted.json",
);
const firefoxRegression = optional("firefox-ui-regression.json");
const firefoxLongChecks = optional("browser-verification-firefox-long.json");
const firefoxLongRun = optional(
	"browser-verification-targeted-run-firefox-long.json",
);
const firefoxRegressionCurrent = firefoxRegression?.results.every((r) => {
	const item = examples.find((e) => e.id === r.id);
	return item && r.signature === hash(item.program + "\n" + item.query);
});
const firefoxFailure = optional("firefox-119-reproduced-failure.json");
const firefoxInstrumented = optional("firefox-instrumented-failure.json");
const firefoxAppendDiagnostic = optional("firefox-append-regression.json");
const interruptedFirefox = optional(
	"browser-verification-interrupted-firefox.json",
);
let text = `# Cross-browser execution audit

The 119 book examples and 257 proposed exercise solutions are checked in the real TP components. Each result records the expected and displayed values, source digest, browser version and measured execution duration. Chromium and Firefox use Playwright; Safari uses Apple's safaridriver, **not Playwright WebKit**.

Only current-source records count as verified. A single complete campaign also requires all records to belong to its recorded run. Newer targeted records replace older records only in this combined report; complete Safari campaign files remain unchanged. The Current results column shows coverage even when checks were completed across multiple runs; their individual timings remain available below. Example statuses distinguish exact results, equivalent Scheme printing or printed numerical precision, supplied exercise results, and the intentional contradiction in the book. These accepted differences are not hidden failures. Solution demonstration results must match exactly; this does not prove every solution for all possible inputs.

Run time measures the component's actual Run action through completion, including engine/project loading when applicable. The complete playground execution queue is awaited. Total check time also includes document/component setup. Safari navigates to the book page for each example; the Playwright checks retain the page between examples from the same section. This particularly affects total check times. Timings depend on this machine and browser, and are observations rather than benchmarks.

| Browser | Set | Current results | Accepted | Unexpected failures | Single run for latest records | Total campaign (s) | Median Run (s) | Longest Run (s) |
| --- | --- | ---: | ---: | ---: | --- | ---: | ---: | ---: |
${reports.map((r) => `| ${r.browser} | ${r.kind} | ${r.verified}/${r.total} | ${r.successful} | ${r.failed} | ${r.complete ? "yes" : "no"} | ${r.complete ? seconds(r.run.milliseconds) : "—"} | ${seconds(r.median)} | ${seconds(r.max)} |`).join("\n")}

${availability && !reports.filter((r) => r.browser === "Safari").every((r) => r.complete) ? `Safari setup: ${availability.message} Checked: ${availability.checkedAt}. No Safari compatibility claim is made for unexecuted cases.\n` : ""}
${interruptedFirefox ? `Firefox first-attempt incident: the initial campaign completed ${interruptedFirefox.completed} examples before example-119 remained CPU-bound beyond the intended deadline. That run was interrupted; the verifier now enforces a wall-clock limit. Its original records are retained in browser-verification-interrupted-firefox.json. The tables below show the latest recorded checks, including any subsequent retry. No execution time is claimed for the interrupted calculation.\n` : ""}

${
	safariTiming?.largeElapsedGaps?.length
		? `### Safari timing observations

Some total check durations greatly exceed the Run duration reported inside the browser. These raw observations are retained below. macOS power-transition records now establish that the machine slept during these checks. The original successful functional results remain valid, but their interrupted durations must not be used as uninterrupted execution measurements. Raising the Safari window alone does not prevent idle sleep.

The verifier now holds a temporary process-scoped idle-sleep assertion, releases it on completion, records host scheduling gaps and times every WebDriver command. Each HTTP command has its own host-side deadline, including navigation and session setup; a stalled driver aborts the remaining checks instead of being reused. No permanent system setting or Scheme program is changed.

The isolated follow-up checks used the same sources and returned the same expected results. They did not overwrite the complete campaign.

| Exercise | Campaign Run (s) | Campaign total (s) | Isolated Run (s) | Isolated total (s) | Isolated result |
| --- | ---: | ---: | ---: | ---: | --- |
${safariTiming.largeElapsedGaps
	.map((r) => {
		const retry = safariTiming.retries?.find(
			(t) =>
				t.number === r.number &&
				t.signature === r.signature &&
				t.sourceSignature === r.sourceSignature,
		);
		return `| ${r.number} | ${seconds(r.executionMilliseconds)} | ${seconds(r.milliseconds)} | ${seconds(retry?.executionMilliseconds)} | ${seconds(retry?.milliseconds)} | ${retry ? (retry.passed ? "passed" : "failed") : "not repeated"} |`;
	})
	.join("\n")}
`
		: ""
}

${
	incidents
		? `### Diagnosed interruptions and follow-up checks

| Exercise | Recorded host sleep (s) | New Run (s) | New total (s) | Result | Idle-sleep prevention |
| --- | ---: | ---: | ---: | --- | --- |
${incidents.affected
	.map((r) => {
		const rows = Array.isArray(safariGuarded)
			? safariGuarded
			: (safariGuarded?.results ?? []);
		const retry = rows.find((t) => t.number === r.number && t.environment);
		return `| ${r.number} | ${seconds(r.sleep.milliseconds)} | ${seconds(retry?.executionMilliseconds)} | ${seconds(retry?.milliseconds)} | ${retry ? (retry.passed ? "passed" : "failed") : "not yet repeated with guard"} | ${retry?.environment?.wakeLock.active ? "active" : "—"} |`;
	})
	.join("\n")}

Sleep intervals are clipped to each recorded check and derived only from actual macOS Sleep/Wake/DarkWake transitions, not scheduled wake requests. Browser Run and host time use different clocks; the observed differences are not expected to match sleep intervals to the millisecond. Full original campaign records are preserved separately from targeted follow-up checks.
`
		: ""
}
${
	firefoxRegression
		? `### Firefox execution monitoring and final-section regression

The same source/query succeeds in a fresh page and is also used by example-115. The full-traversal failure was reproduced while the Mac remained awake. A Firefox profile of the slowdown found minor garbage collection in 4,326 of the last 4,497 main-thread samples (96.2%). Over that 45-second interval, 8,090 minor collections spent 43.192 seconds collecting, including **42.774 seconds in MarkDebugger**. This localizes the excessive cost to debugger bookkeeping during the allocation-heavy Scheme execution.

The former verifier kept a long asynchronous debugger evaluation pending while awaiting the component's Run method. The corrected verifier schedules the component's actual Run click handler in a separate task, returns from that debugger evaluation immediately, and checks completion with short reads polled from Node. It retains a host-side deadline, source/query checks and comparison with the book. This also supports examples nested inside collapsed exercise statements. It invokes Run exactly once; it does not substitute a result or simplify a program. Completion reads use the same 180-second budget as Run instead of the default 30-second locator timeout: examples 92, 98 and 99 legitimately exceed 30 seconds. Their targeted follow-up results are included in the downloadable evidence.

The compiler-append and native-source-loader experiments were not reliable fixes and were reverted. **All 119 Scheme programs, their queries, the expected results and the tp-scheme runtime remain unchanged.** Their diagnostic records are kept separate from the current checks. The current full Firefox campaign and repeat checks below use the published source files.

#### Same-page repeat checks

${firefoxRegressionCurrent ? "Current-source regression." : "Historical regression: sources predate the latest adaptation."} The seven examples in the compilation section were executed twice consecutively in the same page and live interpreter instances: ${firefoxRegression.results.filter((r) => !["error", "different"].includes(r.status)).length}/${firefoxRegression.results.length} accepted. Each source/query was checked against the book. The separate 119-example campaign below establishes full-traversal coverage; the repeat test alone would not suffice. The reproduced full-traversal timeout and subsequent campaign results are retained separately.
`
		: ""
}

${readingHistoryAudit}

${historyCyclesAudit}

[Download all expected and actual results and timings](docs/browser-compatibility-results.json).
`;
for (const r of reports) {
	text += `\n## ${r.browser}: ${r.kind.toLowerCase()}\n\n`;
	if (!r.rows.length) {
		text += "Not executed.\n";
		continue;
	}
	if (r.run && !r.complete)
		text += `Full-campaign record: ${r.run.browser} ${r.run.version}, ${r.run.startedAt} to ${r.run.finishedAt}.\n\n`;
	text += r.complete
		? `Version: ${r.run.version}. From ${r.run.startedAt} to ${r.run.finishedAt}.\n\n`
		: "Records are partial, stale or from multiple runs; no complete-campaign claim.\n\n";
	if (r.followUpRun)
		text += `Targeted follow-up: ${r.followUpRun.browser} ${r.followUpRun.version}, ${r.followUpRun.completed}/${r.followUpRun.requested} checks, ${r.followUpRun.startedAt} to ${r.followUpRun.finishedAt}.\n\n`;
	text += `Measured Run total: ${seconds(r.sum)} s across ${r.timed} recorded timings.\n\n`;
	if (r.kind === "Examples")
		text +=
			"Statuses: " +
			[...new Set(r.rows.map((e) => e.status))]
				.map((s) => `${s}: ${r.rows.filter((e) => e.status === s).length}`)
				.join(", ") +
			".\n\n";
	text += `| ${r.kind === "Examples" ? "Example" : "Exercise"} | Result | Run (s) | Total check (s) | Detail |\n| --- | --- | ---: | ---: | --- |\n`;
	text +=
		r.rows
			.map(
				(e) =>
					`| ${e.id ?? e.number} | ${!e.current ? "unverified (source changed)" : (e.status ?? (e.passed ? "passed" : "failed"))} | ${seconds(e.executionMilliseconds)} | ${seconds(e.milliseconds)} | ${esc(e.error ?? e.reason ?? "")} |`,
			)
			.join("\n") + "\n";
}
writeFileSync(new URL("reports/browser-compatibility.md", root), text);
writeFileSync(
	new URL("reports/browser-compatibility-results.json", root),
	JSON.stringify(
		{
			generatedAt: new Date().toISOString(),
			historyCyclesReports,
			historyCyclesBeforeFix,
			readingHistoryReports,
			readingHistoryInterruption,
			readingHistoryRemovalInterruption,
			availability,
			safariTiming,
			incidents,
			firefoxInstrumented,
			firefoxAppendDiagnostic,
			safariGuarded,
			safariGuardedRun,
			firefoxRegression,
			firefoxLongChecks,
			firefoxLongRun,
			firefoxRegressionCurrent,
			firefoxFailure,
			interruptedFirefox,
			reports,
		},
		null,
		2,
	) + "\n",
);
