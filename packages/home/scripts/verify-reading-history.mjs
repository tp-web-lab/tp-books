import { writeReadingHistoryReport } from "./reading-history-report.mjs";
import { chromium, firefox } from "@playwright/test";
const standalone = process.env.SICP_URL || "http://127.0.0.1:4352/";
const integrated = process.env.BOOK_URL || "http://127.0.0.1:4347/sicp/";
const results = [];
for (const [name, engine] of Object.entries({ chromium, firefox })) {
	const browser = await engine.launch();
	try {
		for (const [mode, base, fragment] of [
			["standalone", standalone, ""],
			["standalone-anchor", standalone, "#foreword"],
			["integrated", integrated, ""],
			["integrated-anchor", integrated, "#foreword"],
		]) {
			const page = await browser.newPage();
			page.setDefaultTimeout(20000);
			try {
				const url = base + "#/01-foreword.md" + fragment;
				await page.goto(url);
				await page.locator("main h1").waitFor();
				await page.waitForTimeout(1000);
				await page.locator("main").hover();
				await page.mouse.wheel(0, 100);
				await page.waitForTimeout(300);
				const before = await page.locator("main").evaluate((el) => {
					el.scrollTop = 1400;
					return el.scrollTop;
				});
				if (before < 1000)
					throw Error("Reading page is not sufficiently scrollable");
				await page.locator("tp-button[data-books-home]").click();
				await page
					.getByRole("heading", { name: "TP Books", exact: true })
					.waitFor();
				await page.goBack();
				await page.locator("main h1").filter({ hasText: "Foreword" }).waitFor();
				let restored = true;
				try {
					await page.waitForFunction(
						(y) => Math.abs(document.querySelector("main").scrollTop - y) < 3,
						before,
						{ timeout: 6000 },
					);
				} catch {
					restored = false;
				}
				await page.waitForTimeout(500);
				const after = await page.locator("main").evaluate((el) => el.scrollTop);
				await page.locator("main").hover();
				await page.mouse.wheel(0, 200);
				await page.waitForTimeout(500);
				const continued = await page
					.locator("main")
					.evaluate((el) => el.scrollTop > 1500);
				results.push({
					browser: name,
					expectedUrl: url,
					actualUrl: page.url(),
					homeVisited: true,
					continued,
					mode,
					before,
					saved: await page.evaluate(
						() => history.state?.tpMultiPagesReadingPosition,
					),
					after,
					url: page.url(),
					passed:
						restored &&
						continued &&
						Math.abs(after - before) < 3 &&
						page.url() === url,
				});
				console.log(JSON.stringify(results.at(-1)));
			} finally {
				await page.close();
			}
		}
	} finally {
		writeReadingHistoryReport(
			name,
			browser.version(),
			results.filter((row) => row.browser === name),
		);
		await browser.close();
	}
}
if (results.some((r) => !r.passed)) process.exitCode = 1;
