import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { readBrowserRecords } from "./browser-records.mjs";
test("A newer targeted failure replaces an older success without modifying original evidence", () => {
	const folder = mkdtempSync(join(tmpdir(), "sicp-records-")),
		root = pathToFileURL(folder + "/");
	const baseline = [
		{ id: "one", checkedAt: "2026-11-23T10:00:00Z", status: "passed" },
		{ id: "two", checkedAt: "2026-11-23T12:00:00Z", status: "passed" },
	];
	const target = [
		{ id: "one", checkedAt: "2026-11-23T11:00:00Z", status: "error" },
		{ id: "two", checkedAt: "2026-11-23T11:00:00Z", status: "error" },
	];
	try {
		writeFileSync(
			new URL("examples-safari.json", root),
			JSON.stringify({ results: baseline }),
		);
		writeFileSync(
			new URL("examples-safari-targeted.json", root),
			JSON.stringify(target),
		);
		assert.deepEqual(
			readBrowserRecords(root, "examples", "-safari").map((r) => r.status),
			["error", "passed"],
		);
		assert.deepEqual(
			JSON.parse(readFileSync(new URL("examples-safari.json", root))).results,
			baseline,
		);
	} finally {
		rmSync(folder, { recursive: true, force: true });
	}
});
