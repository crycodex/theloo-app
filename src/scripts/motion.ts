import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function prefersReducedMotion() {
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function revealImmediate() {
	gsap.set(".reveal, .hero-mark-wrap, .hero-logo, .hero-tagline, .hero-sub, .hero-ctas", {
		clearProps: "all",
		autoAlpha: 1,
		y: 0,
		scale: 1,
	});
}

function initHero() {
	const mark = document.querySelector(".hero-mark-wrap");
	if (!mark) return;

	const logo = document.querySelector(".hero-logo");
	const tagline = document.querySelector(".hero-tagline");
	const sub = document.querySelector(".hero-sub");
	const ctas = document.querySelector(".hero-ctas");
	const glow = document.querySelector(".hero-glow");
	const ring = document.querySelector(".hero-mark");

	const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

	gsap.set(mark, { autoAlpha: 0, y: 36, scale: 0.94 });
	if (logo) gsap.set(logo, { autoAlpha: 0, scale: 0.9 });
	gsap.set([tagline, sub, ctas].filter(Boolean), { autoAlpha: 0, y: 24 });

	tl.to(mark, { autoAlpha: 1, y: 0, scale: 1, duration: 1.15 })
		.to(logo, { autoAlpha: 1, scale: 1, duration: 0.65 }, "-=0.55")
		.to(tagline, { autoAlpha: 1, y: 0, duration: 0.75 }, "-=0.35")
		.to(sub, { autoAlpha: 1, y: 0, duration: 0.65 }, "-=0.5")
		.to(ctas, { autoAlpha: 1, y: 0, duration: 0.65 }, "-=0.4");

	if (ring) {
		gsap.to(ring, {
			scale: 1.045,
			duration: 2.8,
			ease: "sine.inOut",
			yoyo: true,
			repeat: -1,
		});
	}

	if (glow) {
		gsap.to(glow, {
			scale: 1.14,
			opacity: 0.8,
			duration: 3.2,
			ease: "sine.inOut",
			yoyo: true,
			repeat: -1,
		});
	}
}

function batchReveal(selector: string, vars: gsap.TweenVars = {}) {
	const items = gsap.utils.toArray<HTMLElement>(selector);
	if (!items.length) return;

	gsap.set(items, { autoAlpha: 0, y: 36 });
	ScrollTrigger.batch(items, {
		start: "top 88%",
		once: true,
		onEnter: (batch) => {
			gsap.to(batch, {
				autoAlpha: 1,
				y: 0,
				duration: 0.75,
				ease: "power3.out",
				stagger: 0.1,
				overwrite: true,
				...vars,
			});
		},
	});
}

function initScrollReveals() {
	const simple = gsap.utils.toArray<HTMLElement>(
		".reveal:not(.feature-card):not(.social-card):not(.step):not(.cta-panel)",
	);

	simple.forEach((el) => {
		gsap.from(el, {
			autoAlpha: 0,
			y: 32,
			duration: 0.8,
			ease: "power3.out",
			scrollTrigger: {
				trigger: el,
				start: "top 88%",
				once: true,
			},
		});
	});

	batchReveal(".feature-card");
	batchReveal(".social-card");
	batchReveal(".step", { stagger: 0.08, duration: 0.65 });
	batchReveal(".cta-panel", { y: 28 });
	batchReveal(".legal-article .reveal-block", { y: 20, stagger: 0.06 });
}

function initCtaBreath() {
	const img = document.querySelector(".cta-mark img");
	if (!img) return;

	gsap.to(img, {
		scale: 1.07,
		duration: 2.6,
		ease: "sine.inOut",
		yoyo: true,
		repeat: -1,
	});
}

function initHeaderState() {
	const header = document.querySelector(".site-header");
	if (!header) return;

	ScrollTrigger.create({
		start: 8,
		onUpdate: (self) => {
			header.classList.toggle("is-scrolled", self.scroll() > 8);
		},
	});
}

export function initMotion() {
	if (prefersReducedMotion()) {
		revealImmediate();
		return;
	}

	document.documentElement.classList.add("js-motion");
	initHero();
	initScrollReveals();
	initCtaBreath();
	initHeaderState();
}
