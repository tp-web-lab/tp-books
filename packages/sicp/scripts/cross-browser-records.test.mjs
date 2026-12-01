import { readBrowserRecords } from "./browser-records.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { executableSolutions } from "./exercises/solutions/index.mjs";
import { compareResult } from "./compare-results.mjs";
const root = new URL("../", import.meta.url),
	hash = (s) => createHash("sha256").update(s).digest("hex");
const read = (name) => readFileSync(new URL(name, root), "utf8");
for (const browser of ["firefox", "safari"])
	test(`${browser}: stored checks retain current source identities, outcomes and timings`, () => {
		for (const kind of ["examples", "solutions"]) {
			const filename =
				(kind === "examples"
					? "browser-verification"
					: "solution-browser-verification") +
				"-" +
				browser +
				".json";
			if (!existsSync(new URL(filename, root))) continue;
			const records = readBrowserRecords(
				root,
				kind === "examples"
					? "browser-verification"
					: "solution-browser-verification",
				"-" + browser,
			);
			const items =
				kind === "examples"
					? JSON.parse(read("examples.json"))
					: Object.values(executableSolutions);
			assert.equal(records.length, items.length, filename);
			assert.equal(
				new Set(records.map((r) => r.id ?? r.number)).size,
				items.length,
				filename,
			);
			for (const item of items) {
				const id = item.id ?? item.number,
					r = records.find((r) => (r.id ?? r.number) === id);
				assert.ok(r, id);
				assert.equal(r.expected, item.expected, id);
				assert.ok(Number.isFinite(Date.parse(r.checkedAt)), id);
				assert.ok(Number.isFinite(Date.parse(r.runId)), id);
				assert.ok(Number.isFinite(r.milliseconds) && r.milliseconds >= 0, id);
				if (kind === "examples") {
					assert.equal(r.signature, hash(item.program + "\n" + item.query), id);
					if (r.sourceMatches && r.queryMatches && !r.shadow)
						assert.equal(r.status, compareResult(item, r).status, id);
					else assert.equal(r.status, "error", id);
				} else {
					const reference = item.reference
						? read("public/docs/exercises/reference-" + item.reference + ".scm")
						: "";
					assert.equal(
						r.signature,
						hash(
							reference +
								"\n" +
								item.code +
								"\n(define (run-exercise)\n" +
								item.query +
								"\n)",
						),
						id,
					);
					assert.equal(
						r.sourceSignature,
						hash(
							reference +
								"\n" +
								read(
									"public/docs/exercises/exercise-" +
										item.number.replace(".", "-") +
										".solution.scm",
								),
						),
						id,
					);
					assert.equal(
						r.passed,
						!!(
							!r.error &&
							r.sourceMatches &&
							!r.shadow &&
							r.actual === item.expected
						),
						id,
					);
				}
				if (
					kind === "examples"
						? !["error", "different"].includes(r.status)
						: r.passed
				) {
					assert.ok(
						Number.isFinite(r.executionMilliseconds) &&
							r.executionMilliseconds >= 0,
						id,
					);
					assert.ok(r.milliseconds >= r.executionMilliseconds, id);
				}
			}
		}
	});
