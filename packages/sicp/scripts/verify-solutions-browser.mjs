import { startVerificationGuard } from "./browser-verification-guard.mjs";
const guard = startVerificationGuard();
import { chromium, firefox, webkit } from "@playwright/test";
const browserName = process.env.SICP_BROWSER || "chromium";
if (!["chromium", "firefox", "webkit"].includes(browserName))
	throw Error("Unknown browser: " + browserName);
const suffix = browserName === "chromium" ? "" : "-" + browserName;
const reportFile = (name) => name.replace(".json", suffix + ".json");
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { executableSolutions } from "./exercises/solutions/index.mjs";
const root = new URL("../", import.meta.url);
const startedAt = new Date().toISOString(),
	start = performance.now();
const requested = Object.values(executableSolutions).filter(
	(item) =>
		!process.env.SICP_IDS ||
		process.env.SICP_IDS.split(",").includes(item.number),
);
const output = new URL(reportFile("solution-browser-verification.json"), root);
const previous = existsSync(output)
	? JSON.parse(readFileSync(output, "utf8")).results
	: [];
const results = [],
	base = process.env.BOOK_URL || "http://127.0.0.1:4344/";
const digest = (value) => createHash("sha256").update(value).digest("hex");
const browser = await { chromium, firefox, webkit }[browserName].launch();
try {
	for (const item of requested) {
		const reference = item.reference
			? readFileSync(
					new URL(
						`public/docs/exercises/reference-${item.reference}.scm`,
						root,
					),
					"utf8",
				)
			: "";
		const program =
			item.code + "\n(define (run-exercise)\n" + item.query + "\n)";
		const filename = `exercise-${item.number.replace(".", "-")}.solution.scm`;
		const source = readFileSync(
			new URL("public/docs/exercises/" + filename, root),
			"utf8",
		);
		const signature = digest(reference + "\n" + program),
			sourceSignature = digest(reference + "\n" + source);
		if (
			process.env.SICP_ONLY_STALE &&
			previous.some(
				(r) =>
					r.number === item.number &&
					r.passed &&
					r.signature === signature &&
					r.sourceSignature === sourceSignature,
			)
		)
			continue;
		const component = item.reference ? "tp-scheme-playground" : "tp-scheme";
		const budget = item.number === "5.50" ? 900000 : 180000;
		const page = await browser.newPage();
		page.setDefaultTimeout(budget);
		await page.routeWebSocket("**", () => {});
		const project = {
			name: "Solution " + item.number,
			entry: "/exercise.scm",
			files: [
				{ path: "/reference.scm", language: "scheme", content: reference },
				{ path: "/exercise.scm", language: "scheme", content: source },
			],
		};
		await page.route("**/__solution_check", (r) =>
			r.fulfill({
				contentType: "text/html",
				body: "<!doctype html><body></body>",
			}),
		);
		await page.route("**/__solution.json", (r) =>
			r.fulfill({
				contentType: "application/json",
				body: JSON.stringify(project),
			}),
		);
		const began = performance.now();
		let timer,
			heartbeat,
			actual = "",
			error,
			executionMilliseconds,
			sourceMatches = false,
			shadow = false;
		console.log("Running", item.number, component);
		try {
			await Promise.race([
				(async () => {
					await page.goto(new URL("__solution_check", base).href);
					await page.evaluate(
						async ({ component, filename }) => {
							await import(
								`/@tp/tp-components/components/${component.slice(3)}/${component.slice(3)}.js`
							);
							const c = document.createElement(component);
							const run = c.run.bind(c);
							c.run = (...args) => {
								window.__solutionRunStart = performance.now();
								return run(...args);
							};
							if (component === "tp-scheme-playground")
								c.src = "/__solution.json";
							else {
								c.setAttribute("mode", "simple");
								c.setAttribute("src", "/docs/exercises/" + filename);
								c.setAttribute("query", "(run-exercise)");
							}
							document.body.append(c);
						},
						{ component, filename },
					);
					if (item.reference) {
						await page.waitForFunction(
							() => window.__tpSchemeSessions?.size > 0,
						);
						const result = await page.evaluate(async () => {
							const c = document.querySelector("tp-scheme-playground");
							await Promise.all(
								[...window.__tpSchemeSessions.values()].map((s) => s.queue),
							);
							return {
								actual:
									c
										.querySelector("iframe")
										?.contentDocument?.querySelector("[data-scheme-output]")
										?.textContent?.trim() ?? "",
								executionMilliseconds: Math.round(
									performance.now() - window.__solutionRunStart,
								),
								project: c.getProject(),
								shadow: c.shadowRoot !== null,
							};
						});
						actual = result.actual;
						executionMilliseconds = result.executionMilliseconds;
						shadow = result.shadow;
						sourceMatches =
							result.project.files.find((f) => f.path === "/exercise.scm")
								?.content === source &&
							result.project.files.find((f) => f.path === "/reference.scm")
								?.content === reference;
					} else {
						await page.waitForFunction(() =>
							document
								.querySelector("tp-code-editor")
								?.getValue()
								?.includes("(define (run-exercise)"),
						);
						sourceMatches = await page.evaluate(
							(source) =>
								document.querySelector("tp-code-editor").getValue().trim() ===
								source.trim(),
							source,
						);
						const result = await page.evaluate(async () => {
							const c = document.querySelector("tp-scheme");
							await c.run();
							return {
								actual: c.querySelector("[role=log]")?.textContent ?? "",
								executionMilliseconds: Math.round(
									performance.now() - window.__solutionRunStart,
								),
								shadow: c.shadowRoot !== null,
							};
						});
						actual = result.actual
							.replace(/^> Program reloaded\.\s*/, "")
							.replace(/^>\s*\(run-exercise\)\s*/, "")
							.trim();
						executionMilliseconds = result.executionMilliseconds;
						shadow = result.shadow;
					}
				})(),
				new Promise((_, reject) => {
					timer = setTimeout(
						() => reject(Error(`Execution exceeded ${budget} ms`)),
						budget,
					);
				}),
			]);
		} catch (e) {
			error = e.message;
		} finally {
			clearTimeout(timer);
			clearInterval(heartbeat);
		}
		const result = {
			number: item.number,
			component,
			filename,
			signature,
			sourceSignature,
			sourceMatches,
			shadow,
			runId: startedAt,
			checkedAt: new Date().toISOString(),
			expected: item.expected,
			actual,
			error,
			executionMilliseconds,
			milliseconds: Math.round(performance.now() - began),
			passed: !error && sourceMatches && !shadow && actual === item.expected,
		};
		results.push(result);
		console.log(
			item.number,
			result.passed ? "PASS" : "FAIL",
			result.milliseconds + "ms",
			error ?? actual,
		);
		const merged = new Map(previous.map((r) => [r.number, r]));
		for (const r of results) merged.set(r.number, r);
		writeFileSync(
			output,
			JSON.stringify(
				{
					date: new Date().toISOString(),
					engine: browserName + " / LIPS",
					results: [...merged.values()].sort((a, b) =>
						a.number.localeCompare(b.number, undefined, { numeric: true }),
					),
				},
				null,
				2,
			) + "\n",
		);
		await page.close();
	}
	if (!process.env.SICP_IDS && !process.env.SICP_ONLY_STALE)
		writeFileSync(
			new URL(reportFile("solution-browser-verification-run.json"), root),
			JSON.stringify(
				{
					startedAt,
					finishedAt: new Date().toISOString(),
					milliseconds: Math.round(performance.now() - start),
					base,
					browser: browserName,
					version: browser.version(),
					environment: guard.snapshot(),
					requested: requested.length,
					completed: results.length,
					passed: results.filter((r) => r.passed).length,
					failed: results.filter((r) => !r.passed).length,
					interpreters: results.filter((r) => r.component === "tp-scheme")
						.length,
					playgrounds: results.filter(
						(r) => r.component === "tp-scheme-playground",
					).length,
				},
				null,
				2,
			) + "\n",
		);
} finally {
	try {
		await browser.close();
	} finally {
		guard.stop();
	}
}
console.log(results.filter((r) => r.passed).length + "/" + results.length);
if (results.some((r) => !r.passed)) process.exitCode = 1;
