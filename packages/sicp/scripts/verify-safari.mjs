// Native Safari verification through Apple's WebDriver (not Playwright WebKit).
import { createServer } from "node:http";
import {
	startVerificationGuard,
	webdriverCommand,
} from "./browser-verification-guard.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { executableSolutions } from "./exercises/solutions/index.mjs";
import { compareResult } from "./compare-results.mjs";
const root = new URL("../", import.meta.url),
	base = process.env.BOOK_URL || "http://127.0.0.1:4345/";
const driver = process.env.SAFARI_DRIVER || "http://127.0.0.1:4445";
const hash = (s) => createHash("sha256").update(s).digest("hex");
const read = (name) => readFileSync(new URL(name, root), "utf8");
const save = (name, value) =>
	writeFileSync(new URL(name, root), JSON.stringify(value, null, 2) + "\n");
const guard = startVerificationGuard();
const command = (path, data, method = "POST", timeoutMilliseconds = 65000) =>
	webdriverCommand(driver + path, data, { method, timeoutMilliseconds });
let project;
const server = createServer(async (req, res) => {
	if (req.url === "/__solution_check") {
		res.setHeader("Content-Type", "text/html");
		res.end("<!doctype html><body></body>");
		return;
	}
	if (req.url === "/__solution.json") {
		res.setHeader("Content-Type", "application/json");
		res.end(JSON.stringify(project));
		return;
	}
	try {
		const response = await fetch(new URL(req.url, base), {
			signal: AbortSignal.timeout(30000),
		});
		res.statusCode = response.status;
		res.setHeader(
			"Content-Type",
			response.headers.get("content-type") || "application/octet-stream",
		);
		res.end(Buffer.from(await response.arrayBuffer()));
	} catch (e) {
		res.statusCode = 502;
		res.end(String(e));
	}
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const origin = "http://127.0.0.1:" + server.address().port;
let session;
try {
	const created = await command("/session", {
		capabilities: { alwaysMatch: { browserName: "safari" } },
	});
	session = created.sessionId;
	const version = created.capabilities.browserVersion;
	let scriptBudget = 180000,
		commandTrace = [],
		fatalDriver = false;
	const cmd = async (path, data, method) => {
		const began = performance.now();
		try {
			return await command(
				"/session/" + session + path,
				data,
				method,
				path === "/execute/async"
					? scriptBudget + 5000
					: path === "/url"
						? 65000
						: 10000,
			);
		} finally {
			commandTrace.push({
				command: path,
				milliseconds: Math.round(performance.now() - began),
			});
		}
	};
	await cmd("/timeouts", { script: 960000, pageLoad: 60000, implicit: 0 });
	const evaluate = (fn, arg) =>
		cmd("/execute/async", {
			script: `const done=arguments[arguments.length-1];Promise.resolve((${fn.toString()})(arguments[0])).then(v=>done({result:v}),e=>done({failure:String(e.stack||e)}));`,
			args: [arg ?? null],
		}).then((v) => {
			if (v.failure) throw Error(v.failure);
			return v.result;
		});
	for (const kind of ["examples", "solutions"].filter(
		(k) => !process.env.SICP_KIND || process.env.SICP_KIND === k,
	)) {
		const startedAt = new Date().toISOString(),
			began = performance.now(),
			results = [];
		const items = (
			kind === "examples"
				? JSON.parse(read("examples.json"))
				: Object.values(executableSolutions)
		).filter(
			(i) =>
				!process.env.SICP_IDS ||
				process.env.SICP_IDS.split(",").includes(i.id || i.number),
		);
		const outputSuffix = process.env.SICP_IDS ? "-safari-targeted" : "-safari";
		for (const item of items) {
			const start = performance.now(),
				id = item.id || item.number;
			console.log("Running", kind, id);
			const timingMark = guard.mark();
			commandTrace = [];
			scriptBudget = kind === "solutions" && id === "5.50" ? 900000 : 180000;
			let record;
			const identity =
				kind === "examples"
					? {
							id: item.id,
							expected: item.expected,
							signature: hash(item.program + "\n" + item.query),
						}
					: (() => {
							const reference = item.reference
								? read(
										"public/docs/exercises/reference-" +
											item.reference +
											".scm",
									)
								: "";
							const filename =
								"exercise-" + item.number.replace(".", "-") + ".solution.scm";
							return {
								number: item.number,
								expected: item.expected,
								component: item.reference
									? "tp-scheme-playground"
									: "tp-scheme",
								filename,
								signature: hash(
									reference +
										"\n" +
										item.code +
										"\n(define (run-exercise)\n" +
										item.query +
										"\n)",
								),
								sourceSignature: hash(
									reference + "\n" + read("public/docs/exercises/" + filename),
								),
							};
						})();
			try {
				await cmd("/timeouts", {
					script: scriptBudget,
					pageLoad: 60000,
					implicit: 0,
				});
				if (kind === "examples") {
					// Run the example on its actual book page.
					await cmd("/url", { url: origin + "#/" + item.page });
					const result = await evaluate(async (item) => {
						const until = async (fn) => {
							const start = Date.now();
							while (!fn()) {
								if (Date.now() - start > 30000)
									throw Error("Component loading timeout");
								await new Promise((r) => setTimeout(r, 50));
							}
						};
						await customElements.whenDefined("tp-scheme");
						await until(
							() =>
								document
									.getElementById(item.id)
									?.querySelector("tp-code-editor")
									?.getValue?.()
									?.trim() === item.program.trim(),
						);
						const el = document.getElementById(item.id);
						await until(() => el.getAttribute("aria-busy") !== "true");
						const sourceMatches =
								el.querySelector("tp-code-editor").getValue().trim() ===
								item.program.trim(),
							queryMatches = el.getAttribute("query") === item.query;
						const start = performance.now();
						await el.run();
						const executionMilliseconds = Math.round(performance.now() - start);
						const transcript =
								el.querySelector(".tp-interpreter-output")?.textContent || "",
							marker = "> " + item.query + "\n",
							at = transcript.lastIndexOf(marker),
							actual = (
								at >= 0 ? transcript.slice(at + marker.length) : transcript
							).trim();
						return {
							actual,
							transcript,
							sourceMatches,
							queryMatches,
							shadow: el.shadowRoot !== null,
							executionMilliseconds,
							...(actual.includes("ERROR:")
								? { error: actual.slice(actual.indexOf("ERROR:") + 6).trim() }
								: {}),
						};
					}, item);
					record = {
						id: item.id,
						expected: item.expected,
						signature: hash(item.program + "\n" + item.query),
						...result,
						...compareResult(item, result),
					};
					if (!result.sourceMatches || !result.queryMatches || result.shadow)
						Object.assign(record, {
							status: "error",
							reason: "Source/query/light DOM mismatch",
						});
				} else {
					const reference = item.reference
						? read("public/docs/exercises/reference-" + item.reference + ".scm")
						: "";
					const filename =
							"exercise-" + item.number.replace(".", "-") + ".solution.scm",
						source = read("public/docs/exercises/" + filename);
					const component = item.reference
						? "tp-scheme-playground"
						: "tp-scheme";
					project = {
						name: "Solution " + item.number,
						entry: "/exercise.scm",
						files: [
							{
								path: "/reference.scm",
								language: "scheme",
								content: reference,
							},
							{ path: "/exercise.scm", language: "scheme", content: source },
						],
					};
					await cmd("/url", { url: origin + "/__solution_check" });
					const result = await evaluate(
						async ({ component, filename, source, reference }) => {
							await import(
								"/@tp/tp-components/components/" +
									component.slice(3) +
									"/" +
									component.slice(3) +
									".js"
							);
							const until = async (fn) => {
								const start = Date.now();
								while (!fn()) {
									if (Date.now() - start > 30000)
										throw Error("Component loading timeout");
									await new Promise((r) => setTimeout(r, 50));
								}
							};
							const c = document.createElement(component),
								run = c.run.bind(c);
							let start;
							c.run = (...args) => {
								start = performance.now();
								return run(...args);
							};
							if (reference) c.src = "/__solution.json";
							else {
								c.setAttribute("mode", "simple");
								c.setAttribute("src", "/docs/exercises/" + filename);
								c.setAttribute("query", "(run-exercise)");
							}
							document.body.append(c);
							let actual, sourceMatches;
							if (reference) {
								await until(() => window.__tpSchemeSessions?.size > 0);
								await Promise.all(
									[...window.__tpSchemeSessions.values()].map((s) => s.queue),
								);
								actual =
									c
										.querySelector("iframe")
										?.contentDocument?.querySelector("[data-scheme-output]")
										?.textContent?.trim() || "";
								const p = c.getProject();
								sourceMatches =
									p.files.find((f) => f.path === "/exercise.scm")?.content ===
										source &&
									p.files.find((f) => f.path === "/reference.scm")?.content ===
										reference;
							} else {
								await until(
									() =>
										c.querySelector("tp-code-editor")?.getValue?.()?.trim() ===
										source.trim(),
								);
								sourceMatches =
									c.querySelector("tp-code-editor").getValue().trim() ===
									source.trim();
								await c.run();
								actual = (c.querySelector("[role=log]")?.textContent || "")
									.replace(/^> Program reloaded\.\s*/, "")
									.replace(/^>\s*\(run-exercise\)\s*/, "")
									.trim();
							}
							return {
								actual,
								sourceMatches,
								shadow: c.shadowRoot !== null,
								executionMilliseconds: Math.round(performance.now() - start),
							};
						},
						{ component, filename, source, reference },
					);
					record = {
						number: item.number,
						component,
						filename,
						expected: item.expected,
						signature: hash(
							reference +
								"\n" +
								item.code +
								"\n(define (run-exercise)\n" +
								item.query +
								"\n)",
						),
						sourceSignature: hash(reference + "\n" + source),
						...result,
						passed:
							result.actual === item.expected &&
							result.sourceMatches &&
							!result.shadow,
					};
				}
			} catch (error) {
				fatalDriver = error.code === "WEBDRIVER_HOST_TIMEOUT";
				record =
					kind === "examples"
						? { ...identity, status: "error", error: String(error) }
						: { ...identity, passed: false, error: String(error) };
			}
			Object.assign(record, {
				commandTimings: commandTrace,
				environment: guard.snapshot(timingMark),
				runId: startedAt,
				checkedAt: new Date().toISOString(),
				milliseconds: Math.round(performance.now() - start),
			});
			results.push(record);
			const prefix =
				kind === "examples"
					? "browser-verification"
					: "solution-browser-verification";
			save(
				prefix + outputSuffix + ".json",
				kind === "examples"
					? results
					: {
							date: new Date().toISOString(),
							engine: "Safari / LIPS",
							results,
						},
			);
			console.log(
				id,
				record.status ?? (record.passed ? "PASS" : "FAIL"),
				record.milliseconds,
				record.error ?? JSON.stringify(record.actual)?.slice(0, 150),
			);
			if (fatalDriver) break;
		}
		const failed = results.filter((r) =>
			kind === "examples"
				? ["error", "different"].includes(r.status)
				: !r.passed,
		).length;
		const prefix =
			kind === "examples"
				? "browser-verification"
				: "solution-browser-verification";
		save(prefix + "-run" + outputSuffix + ".json", {
			startedAt,
			finishedAt: new Date().toISOString(),
			milliseconds: Math.round(performance.now() - began),
			browser: "Safari",
			environment: guard.snapshot(),
			aborted: fatalDriver,
			version,
			base,
			requested: items.length,
			completed: results.length,
			failed,
			passed: results.length - failed,
			statuses:
				kind === "examples"
					? Object.fromEntries(
							[...new Set(results.map((r) => r.status))].map((s) => [
								s,
								results.filter((r) => r.status === s).length,
							]),
						)
					: undefined,
			interpreters:
				kind === "solutions"
					? results.filter((r) => r.component === "tp-scheme").length
					: undefined,
			playgrounds:
				kind === "solutions"
					? results.filter((r) => r.component === "tp-scheme-playground").length
					: undefined,
		});
		if (failed) process.exitCode = 1;
		if (fatalDriver) break;
	}
} finally {
	try {
		if (session) await command("/session/" + session, null, "DELETE", 5000);
	} finally {
		server.closeAllConnections();
		server.close();
		guard.stop();
	}
}
