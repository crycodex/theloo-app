import { strings, type Lang, type StringKey } from "../i18n/strings";

const STORAGE_KEY = "theloop-lang";

function getStoredLang(): Lang {
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored === "en" || stored === "es") return stored;
	} catch {
		/* ignore */
	}
	return "es";
}

function setLangButtons(lang: Lang) {
	document.querySelectorAll<HTMLElement>("[data-lang-btn]").forEach((btn) => {
		const isActive = btn.dataset.langBtn === lang;
		btn.setAttribute("aria-pressed", String(isActive));
		btn.classList.toggle("is-active", isActive);
	});
}

export function applyLang(lang: Lang) {
	document.documentElement.lang = lang;

	document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
		const key = el.dataset.i18n as StringKey | undefined;
		if (!key) return;
		const value = strings[lang][key];
		if (value) el.textContent = value;
	});

	document.querySelectorAll<HTMLElement>("[data-i18n-attr]").forEach((el) => {
		const raw = el.dataset.i18nAttr;
		if (!raw) return;
		raw.split(",").forEach((pair) => {
			const [attr, key] = pair.trim().split(":");
			if (!attr || !key) return;
			const value = strings[lang][key as StringKey];
			if (value) el.setAttribute(attr, value);
		});
	});

	const page = document.body.dataset.page ?? "home";
	if (page === "home") {
		document.title = strings[lang]["meta.title"];
		const desc = document.querySelector('meta[name="description"]');
		if (desc) desc.setAttribute("content", strings[lang]["meta.description"]);
	}

	setLangButtons(lang);

	try {
		localStorage.setItem(STORAGE_KEY, lang);
	} catch {
		/* ignore */
	}

	document.dispatchEvent(new CustomEvent("theloop:lang", { detail: { lang } }));
}

export function initI18n() {
	const lang = getStoredLang();
	applyLang(lang);

	document.querySelectorAll<HTMLElement>("[data-lang-btn]").forEach((btn) => {
		btn.addEventListener("click", () => {
			const next = btn.dataset.langBtn as Lang;
			if (next === "es" || next === "en") applyLang(next);
		});
	});
}
