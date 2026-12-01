/** Per-example budget shared by verification and regression tests. */
export function exampleTimeout(item) {
	return (
		item.timeout ??
		(/count-change|stream-ref/.test(item.query) ? 120000 : 60000)
	);
}
