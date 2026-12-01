import { spawn } from "node:child_process";
import { request } from "node:http";

/** Temporary process-scoped idle-sleep assertion; never changes system settings. */
export function startVerificationGuard() {
	const started = performance.now(),
		gaps = [];
	let last = started,
		lastWall = Date.now();
	const wakeLock = {
		method: process.platform === "darwin" ? "caffeinate -i" : "not available",
		active: false,
	};
	const child =
		process.platform === "darwin"
			? spawn("/usr/bin/caffeinate", ["-i", "-w", String(process.pid)], {
					stdio: "ignore",
				})
			: null;
	child?.on("spawn", () => {
		wakeLock.active = true;
	});
	child?.on("error", (e) => {
		wakeLock.error = e.message;
		wakeLock.active = false;
	});
	child?.on("exit", () => {
		wakeLock.active = false;
	});
	const timer = setInterval(() => {
		const now = performance.now(),
			wall = Date.now();
		// Some monotonic clocks pause during sleep; retain wall-clock gaps too.
		const elapsed = Math.max(now - last, wall - lastWall);
		if (elapsed > 5000)
			gaps.push({
				at: new Date().toISOString(),
				from: last,
				to: now,
				milliseconds: Math.round(elapsed),
			});
		last = now;
		lastWall = wall;
	}, 250);
	timer.unref();
	return {
		mark: () => performance.now(),
		snapshot(since = started) {
			const interruptions = gaps.filter((g) => g.to >= since);
			return {
				wakeLock: { ...wakeLock },
				timingReliable: interruptions.length === 0,
				interruptions,
			};
		},
		stop() {
			clearInterval(timer);
			child?.kill();
		},
	};
}

/** Bounds the entire HTTP command, including waits before WebDriver starts a script. */
export function webdriverCommand(
	url,
	data,
	{ method = "POST", timeoutMilliseconds = 65000 } = {},
) {
	return new Promise((resolve, reject) => {
		const req = request(
			url,
			{ method, headers: { "Content-Type": "application/json" } },
			(res) => {
				let body = "";
				res.on("data", (chunk) => {
					body += chunk;
				});
				res.on("error", reject);
				res.on("end", () => {
					try {
						const value = JSON.parse(body).value;
						if (value?.error) reject(Error(value.error + ": " + value.message));
						else resolve(value);
					} catch (error) {
						reject(error);
					}
				});
			},
		);
		const timer = setTimeout(() => {
			const error = new Error(
				`WebDriver ${new URL(url).pathname} exceeded ${timeoutMilliseconds} ms (host deadline)`,
			);
			error.code = "WEBDRIVER_HOST_TIMEOUT";
			req.destroy(error);
		}, timeoutMilliseconds);
		req.on("close", () => clearTimeout(timer));
		req.on("error", reject);
		if (data !== undefined && data !== null) req.write(JSON.stringify(data));
		req.end();
	});
}

/** Keep only power transition evidence, excluding unrelated application log entries. */
export function parsePowerTransitions(log) {
	return log.split("\n").flatMap((line) => {
		const m = line.match(
			/^(\d{4}-\d\d-\d\d) (\d\d:\d\d:\d\d) ([+-]\d{4}) (Sleep|Wake|DarkWake)\s+\t(.*)$/,
		);
		if (!m) return [];
		return [
			{
				at: new Date(`${m[1]}T${m[2]}${m[3]}`).toISOString(),
				kind: m[4],
				reason:
					m[4] === "Sleep"
						? (m[5].match(/due to '([^']+)'/)?.[1] ?? "sleep")
						: m[4],
			},
		];
	});
}
export function sleepOverlap(events, start, end) {
	let asleep = null,
		total = 0;
	const intervals = [];
	for (const e of events) {
		const t = Date.parse(e.at);
		if (e.kind === "Sleep") {
			asleep = t;
		} else if (asleep !== null) {
			const from = Math.max(asleep, start),
				to = Math.min(t, end);
			if (to > from) {
				total += to - from;
				intervals.push({
					from: new Date(from).toISOString(),
					to: new Date(to).toISOString(),
					milliseconds: to - from,
				});
			}
			asleep = null;
		}
	}
	return { milliseconds: total, intervals };
}
