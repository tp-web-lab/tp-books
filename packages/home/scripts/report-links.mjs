const reportNames = new Set([
	"audit.md",
	"text-conformity.md",
	"browser-compatibility.md",
	"numbering-demo.md",
]);
/** Keep report navigation inside home; link reading passages to the mounted book. */
export function rewriteAuditLinks(text) {
	return text.replace(
		/(\[[^\]\n]*\]\()([^\s)]+)(\))/g,
		(whole, open, target, close) => {
			if (/^(?:https?:|#)/.test(target)) return whole;
			const [path, ...hash] = target.split("#");
			const anchor = hash.length ? "#" + hash.join("#") : "";
			if (reportNames.has(path)) return `${open}sicp-${path}${anchor}${close}`;
			if (
				/^docs\/(?:scheme-browser-results|solution-browser-results|browser-compatibility-results|exercise-tests-results)\.json$/.test(
					path,
				)
			)
				return `${open}docs/sicp-${path.slice(5)}${anchor}${close}`;
			if (/^[\w-]+\.md$/.test(path))
				return `${open}./sicp/#/${path}${anchor}${close}{target=_top}`;
			if (path.startsWith("docs/img_"))
				return `${open}./sicp/${target}${close}`;
			if (path.startsWith("exercises/"))
				return `${open}./sicp/docs/${target}${close}`;
			if (path.startsWith("original/"))
				return `${open}./sicp/${target}${close}`;
			return whole;
		},
	);
}
