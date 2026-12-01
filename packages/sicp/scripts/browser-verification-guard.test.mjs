import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import {
	webdriverCommand,
	parsePowerTransitions,
	sleepOverlap,
} from "./browser-verification-guard.mjs";
test("A silent WebDriver command has a host deadline, even without response headers", async () => {
	const server = createServer(() => {});
	await new Promise((r) => server.listen(0, "127.0.0.1", r));
	try {
		await assert.rejects(
			webdriverCommand(
				`http://127.0.0.1:${server.address().port}/session/x/url`,
				{ url: "about:blank" },
				{ timeoutMilliseconds: 40 },
			),
			(e) => e.code === "WEBDRIVER_HOST_TIMEOUT",
		);
	} finally {
		server.closeAllConnections();
		await new Promise((r) => server.close(r));
	}
});
test("WebDriver results and script errors remain distinguishable from transport timeouts", async () => {
	const server = createServer((req, res) => {
		res.setHeader("Content-Type", "application/json");
		res.end(
			JSON.stringify({
				value:
					req.url === "/ok"
						? { answer: 42 }
						: { error: "javascript error", message: "bad program" },
			}),
		);
	});
	await new Promise((r) => server.listen(0, "127.0.0.1", r));
	const base = `http://127.0.0.1:${server.address().port}`;
	try {
		assert.deepEqual(await webdriverCommand(base + "/ok", {}), { answer: 42 });
		await assert.rejects(
			webdriverCommand(base + "/bad", {}),
			/javascript error: bad program/,
		);
	} finally {
		server.closeAllConnections();
		await new Promise((r) => server.close(r));
	}
});
test("Sleep evidence uses UTC, excludes scheduled requests and clips to the measured case", () => {
	const events = parsePowerTransitions(
		"2026-11-23 13:02:52 +0100 Sleep               \tEntering Sleep state due to 'Idle Sleep'\n2026-11-23 13:02:54 +0100 Wake Requests       \tprivate unrelated app\n2026-11-23 13:07:25 +0100 DarkWake            \tDarkWake from Deep Idle\n",
	);
	assert.equal(events.length, 2);
	assert.equal(events[0].at, "2026-11-23T12:02:52.000Z");
	assert.equal(events[0].reason, "Idle Sleep");
	assert.equal(
		sleepOverlap(
			events,
			Date.parse("2026-11-23T12:03:00Z"),
			Date.parse("2026-11-23T12:07:00Z"),
		).milliseconds,
		240000,
	);
	assert.equal(
		sleepOverlap(events, 0, Date.parse("2026-11-23T12:02:00Z")).milliseconds,
		0,
	);
});

test("A WebDriver response that stops halfway also reaches the host deadline", async () => {
	const server = createServer((req, res) => {
		res.writeHead(200, { "Content-Type": "application/json" });
		res.write('{"value":');
	});
	await new Promise((r) => server.listen(0, "127.0.0.1", r));
	try {
		await assert.rejects(
			webdriverCommand(
				`http://127.0.0.1:${server.address().port}/session/x/execute/async`,
				{},
				{ timeoutMilliseconds: 40 },
			),
			(e) => e.code === "WEBDRIVER_HOST_TIMEOUT",
		);
	} finally {
		server.closeAllConnections();
		await new Promise((r) => server.close(r));
	}
});
