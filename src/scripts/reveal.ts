export function initReveal() {
	const nodes = document.querySelectorAll(".reveal");
	if (!nodes.length) return;

	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		nodes.forEach((el) => el.classList.add("is-visible"));
		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					observer.unobserve(entry.target);
				}
			});
		},
		{ rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
	);

	nodes.forEach((el) => observer.observe(el));
}
