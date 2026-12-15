import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Language, TRANSLATIONS, TranslationKey } from './translations';

const STORAGE_KEY = 'app.lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
	private readonly document = inject(DOCUMENT);
	private readonly browserLanguage = signal<Language>(this.readBrowser());

	/**
	 * Idioma elegido por el usuario.
	 * Si el valor es nulo, significa que no ha elegido.
	 */
	private readonly userLanguage = signal<Language | null>(this.readSaved());

	readonly currentLanguage = computed<Language>(
		() => this.userLanguage() ?? this.browserLanguage(),
	);

	constructor() {
		// Declara el idioma de la página para accesibilidad y navegadores.
		effect(() => {
			this.document.documentElement.lang = this.currentLanguage();
		});
	}

	setUserLanguage(lang: Language): void {
		this.userLanguage.set(lang);
		try {
			localStorage.setItem(STORAGE_KEY, lang);
		} catch {}
	}

	/**
	 * Devuelve el texto de la `key` en el idioma activo.
	 */
	t(key: TranslationKey): string {
		return TRANSLATIONS[this.currentLanguage()][key];
	}

	private readSaved(): Language | null {
		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			return saved === 'en' || saved === 'es' ? saved : null;
		} catch {
			return null;
		}
	}

	private readBrowser(): Language {
		const language = this.document.defaultView?.navigator.language.toLocaleLowerCase();
		return language?.startsWith('es') ? 'es' : 'en';
	}
}
