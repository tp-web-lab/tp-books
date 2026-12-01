import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const base = process.env.HOME_URL || "http://127.0.0.1:4347/";
const browser = await chromium.launch(),
	page = await browser.newPage(),
	errors = [];
page.setDefaultTimeout(20000);
page.on("pageerror", (e) => errors.push(e.message));
try {
	if (process.env.SICP_URL) {
		await page.goto(process.env.SICP_URL);
		await page
			.getByRole("heading", { name: "Read and experiment", exact: true })
			.waitFor();
		await page.waitForFunction(
			(expected) =>
				document
					.querySelector("tp-button[data-books-home]")
					?.getAttribute("href") === expected,
			new URL(base).href,
		);
		await page.locator("tp-button[data-books-home]").click();
		await page
			.getByRole("heading", { name: "TP Books", exact: true })
			.waitFor();
		assert.equal(new URL(page.url()).pathname, new URL(base).pathname);
		console.log("Standalone SICP toolbar opens TP Books.");
	}
	await page.goto(base);
	await page.getByRole("heading", { name: "TP Books", exact: true }).waitFor();
	await page
		.getByRole("link", { name: "Presentation and adaptation", exact: true })
		.first()
		.click();
	await page
		.getByRole("heading", {
			name: "Structure and Interpretation of Computer Programs",
			exact: true,
		})
		.waitFor();
	await page
		.getByRole("link", { name: "Read the interactive book", exact: true })
		.click();
	await page
		.getByRole("heading", { name: "Read and experiment", exact: true })
		.waitFor();
	assert.equal(new URL(page.url()).pathname, new URL("sicp/", base).pathname);
	const back = page.locator("tp-button[data-books-home]");
	await back.waitFor();
	await page.waitForFunction(
		(expected) =>
			document
				.querySelector("tp-button[data-books-home]")
				?.getAttribute("href") === expected,
		new URL(base).href,
	);
	await back.click();
	await page.getByRole("heading", { name: "TP Books", exact: true }).waitFor();
	assert.equal(new URL(page.url()).pathname, new URL(base).pathname);
	for (const [file, title] of [
		["sicp-audit.md", "Adaptation and execution audit"],
		["sicp-text-conformity.md", "Text conformity with the original PDF"],
		["sicp-browser-compatibility.md", "Cross-browser execution audit"],
		["sicp-numbering-demo.md", "Automatic numbering"],
	]) {
		await page.goto(base + "#/" + file);
		await page.getByRole("heading", { name: title, exact: true }).waitFor();
		assert.doesNotMatch(
			await page.locator("main").innerText(),
			/The requested page could not be loaded/,
		);
		const links = await page
			.locator('main a[href$=".json"]')
			.evaluateAll((links) => links.map((a) => a.href));
		for (const url of links)
			assert.equal((await page.request.get(url)).status(), 200, url);
		if (file === "sicp-numbering-demo.md")
			await page.waitForFunction(
				() =>
					[...document.querySelectorAll("main img")].length > 0 &&
					[...document.querySelectorAll("main img")].every(
						(i) => i.complete && i.naturalWidth > 0,
					),
			);
		console.log(file, "rendered; downloads", links.length);
	}
	await page.goto(base + "#/sicp-audit.md");
	const exercise = page
		.locator(
			'main a[href="./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-2"]',
		)
		.first();
	await exercise.click();
	await page.locator("#sicp-exercise-1-2").waitFor();
	assert.equal(new URL(page.url()).pathname, new URL("sicp/", base).pathname);
	assert.ok(
		page
			.url()
			.endsWith("#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-2"),
	);
	for (const file of [
		"audit.md",
		"text-conformity.md",
		"browser-compatibility.md",
		"numbering-demo.md",
	])
		assert.equal(
			(
				await page.request.get(new URL("sicp/docs/" + file, base).href)
			).status(),
			404,
			file,
		);
	assert.deepEqual(errors, []);
	console.log(
		"Home, all reports, downloads, illustration, reading link and exercise anchor passed.",
	);
} finally {
	await browser.close();
}
