// Keep only top-level book entries visible initially.
// The multi-page component reveals the current page and keeps it in view.
const book = document.querySelector("tp-markdown-multi-pages");
const initialized = new WeakSet();
function initializeNavigation() {
	const tree = book?.querySelector(".tp-markdown-multi-pages-sidebar-tree");
	if (!tree || initialized.has(tree)) return;
	initialized.add(tree);
	// level counts expanded branches: zero leaves the first level visible.
	tree.setAttribute("level", "0");
}
book?.addEventListener("tp-markdown-multi-pages-page-list-change", initializeNavigation);
initializeNavigation();

// Navbar controls arrive asynchronously. Keep this external navigation out of
// the multi-page document router, including sites deployed below a prefix.
function updateBooksHomeLink() {
	const directory = new URL("./", document.baseURI);
	const configured = document.querySelector(
		'meta[name="tp-books-home"]',
	)?.content;
	const home = configured
		? new URL(configured, directory)
		: new URL("../", directory);
	for (const button of book?.querySelectorAll("tp-button[data-books-home]") ??
		[]) {
		if (button.getAttribute("href") !== home.href)
			button.setAttribute("href", home.href);
	}
}
if (book)
	new MutationObserver(updateBooksHomeLink).observe(book, {
		childList: true,
		subtree: true,
	});
updateBooksHomeLink();

