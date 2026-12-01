import { writeReadingHistoryReport } from "./reading-history-report.mjs";
import { webdriverCommand } from "../../sicp/scripts/browser-verification-guard.mjs";
const endpoint = process.env.SAFARI_DRIVER_URL || "http://127.0.0.1:4445";
const command = (path, data) =>
	webdriverCommand(endpoint + path, data, { timeoutMilliseconds: 25000 });
const results = [];
let browserVersion = "not reported";
try {
	for (const [mode, base, fragment] of [
		["standalone", process.env.SICP_URL || "http://127.0.0.1:4352/"],
		["integrated", process.env.BOOK_URL || "http://127.0.0.1:4347/sicp/"],
	].flatMap(([mode, base]) => [
		[mode, base, ""],
		[mode, base, "#foreword"],
	])) {
		const { sessionId, capabilities } = await command("/session", {
			capabilities: { alwaysMatch: { browserName: "safari" } },
		});
		const path = "/session/" + sessionId;
		const execute = (script, args = []) =>
			command(path + "/execute/sync", { script, args });
		const wait = async (script, args = []) => {
			const deadline = Date.now() + 60000;
			while (Date.now() < deadline) {
				if (await execute(script, args)) return;
				await new Promise((r) => setTimeout(r, 100));
			}
			throw Error("Safari condition timed out: " + script);
		};

		browserVersion = capabilities?.browserVersion ?? "not reported";
		try {
			const url = base + "#/01-foreword.md" + fragment;
			await command(path + "/url", { url });
			await wait(
				'return document.querySelector("main h1")?.textContent.includes("Foreword") && document.querySelector("main").scrollHeight>2200 && !!document.querySelector("tp-button[data-books-home]");',
			);
			if (fragment)
				await wait('return !!document.querySelector("main #foreword");');
			// Let initial fragment alignment finish before modelling reader input.
			await new Promise((resolve) => setTimeout(resolve, 800));
			// Model reader input before setting a reproducible scroll position.
			// This ends initial anchor tracking, as an ordinary wheel gesture does.
			await execute(
				'document.querySelector("main").dispatchEvent(new Event("wheel"));',
			);
			const before = await execute(
				'const el=document.querySelector("main");el.scrollTop=1400;return el.scrollTop;',
			);
			await wait(
				'return document.querySelector("tp-button[data-books-home] a")?.href === arguments[0];',
				[
					mode === "standalone"
						? new URL("tp-books/", base).href
						: new URL("../", base).href,
				],
			);

			await execute(
				'document.querySelector("tp-button[data-books-home] a").click();',
			);
			await wait(
				'return document.querySelector("main h1")?.textContent === "TP Books";',
			);
			await command(path + "/back", {});
			await wait(
				'return location.href===arguments[0] && document.querySelector("main h1")?.textContent.includes("Foreword") && Math.abs(document.querySelector("main").scrollTop-arguments[1])<3;',
				[url, before],
			);
			await new Promise((resolve) => setTimeout(resolve, 1000));
			const actualUrl = await execute("return location.href;");
			const after = await execute(
				'return document.querySelector("main").scrollTop;',
			);
			const point = await execute(
				'const r=document.querySelector("main").getBoundingClientRect();return {x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2)};',
			);
			await webdriverCommand(endpoint + path + "/actions", null, {
				method: "DELETE",
				timeoutMilliseconds: 5000,
			});
			await command(path + "/actions", {
				actions: [
					{
						type: "pointer",
						id: "reading-pointer",
						parameters: { pointerType: "mouse" },
						actions: [
							{
								type: "pointerMove",
								origin: "viewport",
								...point,
								duration: 100,
							},
						],
					},
				],
			});
			// Native WebDriver wheel input: do not simulate it with dispatchEvent.
			await command(path + "/actions", {
				actions: [
					{
						type: "wheel",
						id: "reader-" + mode + (fragment ? "-anchor" : ""),
						actions: [
							{
								type: "scroll",
								origin: "viewport",
								...point,
								deltaX: 0,
								deltaY: 400,
								duration: 250,
							},
						],
					},
				],
			});
			await wait(
				'return document.querySelector("main").scrollTop > arguments[0]+100;',
				[after],
			);
			await new Promise((resolve) => setTimeout(resolve, 500));
			const resumedAfterInput = await execute(
				'return document.querySelector("main").scrollTop;',
			);
			// Exercise the pending restoration observer with a later layout change.
			await execute(
				'const marker=document.createElement("div");marker.dataset.readingHistoryProbe="";marker.style.height="1px";document.querySelector("main tp-markdown").append(marker);',
			);
			await new Promise((resolve) => setTimeout(resolve, 1000));
			const resumedAfterLayout = await execute(
				'return document.querySelector("main").scrollTop;',
			);
			const continued =
				resumedAfterInput > after + 100 &&
				Math.abs(resumedAfterLayout - resumedAfterInput) < 3;
			await execute(
				'document.querySelector("[data-reading-history-probe]")?.remove();',
			);
			results.push({
				browser: "Safari",
				continued,
				scrollInput: "native WebDriver wheel",
				resumedAfterInput,
				resumedAfterLayout,
				expectedUrl: url,
				homeVisited: true,
				mode,
				fragment,
				url,
				actualUrl,
				before,
				after,
				passed:
					actualUrl === url &&
					before > 1000 &&
					Math.abs(after - before) < 3 &&
					continued,
			});
			console.log(JSON.stringify(results.at(-1)));
		} finally {
			await webdriverCommand(endpoint + path, null, {
				method: "DELETE",
				timeoutMilliseconds: 5000,
			});
		}
	}
	if (results.some((r) => !r.passed)) process.exitCode = 1;
} finally {
	writeReadingHistoryReport("safari", browserVersion, results);
}
