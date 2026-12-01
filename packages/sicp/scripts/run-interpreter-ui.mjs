/** Schedule the real Run handler, then inspect completion in short evaluations.
 * Never keep `evaluate(async el => await el.run())` pending while LIPS allocates:
 * Firefox's debugger can retain objects and dominate nursery garbage collection.
 */
export async function runInterpreterUi(page, item, { timeout = 180000 } = {}) {
	const id = item.id,
		el = page.locator("tp-scheme#" + id);
	await page.waitForFunction(
		({ id, program, query }) => {
			const el = document.getElementById(id);
			return (
				el?.querySelector("tp-code-editor")?.getValue?.()?.trim() ===
					program.trim() &&
				el.querySelector(".tp-interpreter-prompt tp-textfield")?.value ===
					query &&
				el.getAttribute("aria-busy") !== "true"
			);
		},
		{ id, program: item.program, query: item.query },
		{ timeout: 30000, polling: 100 },
	);
	await el.evaluate(
		(el) => {
			const state = { started: false, busy: false, done: false };
			el.__sicpUiCheck = state;
			const observer = new MutationObserver((records) => {
				if (!state.started) return;
				if (
					el.getAttribute("aria-busy") === "true" ||
					records.some((r) => r.oldValue === "true")
				)
					state.busy = true;
				if (el.getAttribute("aria-busy") === "false" && state.busy) {
					state.executionMilliseconds = Math.round(
						performance.now() - state.start,
					);
					state.done = true;
					observer.disconnect();
				}
			});
			observer.observe(el, {
				attributes: true,
				attributeFilter: ["aria-busy"],
				attributeOldValue: true,
			});
			// The debugger evaluation returns BEFORE this task invokes the component.
			// This also covers examples embedded in a collapsed exercise statement.
			setTimeout(() => {
				state.started = true;
				state.start = performance.now();
				el.querySelector('[data-command="run"]').click();
			}, 0);
		},
		undefined,
		{ timeout },
	);
	let timer,
		stopped = false;
	try {
		await Promise.race([
			(async () => {
				while (
					!stopped &&
					!(await el.evaluate((el) => !!el.__sicpUiCheck?.done, undefined, {
						timeout,
					}))
				)
					await new Promise((resolve) => setTimeout(resolve, 100));
			})(),
			new Promise((_, reject) => {
				timer = setTimeout(
					() => reject(Error(`Run exceeded ${timeout} ms (host deadline)`)),
					timeout,
				);
			}),
		]);
	} finally {
		stopped = true;
		clearTimeout(timer);
	}
	return el.evaluate(
		(el, item) => {
			const state = el.__sicpUiCheck;
			delete el.__sicpUiCheck;
			const transcript =
				el.querySelector(".tp-interpreter-output")?.textContent ?? "";
			const marker = "> " + item.query + "\n",
				at = transcript.lastIndexOf(marker);
			const actual = (
				at >= 0 ? transcript.slice(at + marker.length) : transcript
			).trim();
			return {
				executionMilliseconds: state.executionMilliseconds,
				actual,
				transcript,
				sourceMatches:
					el.querySelector("tp-code-editor")?.getValue().trim() ===
					item.program.trim(),
				queryMatches:
					el.querySelector(".tp-interpreter-prompt tp-textfield")?.value ===
					item.query,
				shadow: el.shadowRoot !== null,
				input: "Run (scheduled click)",
				...(actual.includes("ERROR:")
					? { error: actual.slice(actual.indexOf("ERROR:") + 6).trim() }
					: {}),
			};
		},
		item,
		{ timeout },
	);
}
