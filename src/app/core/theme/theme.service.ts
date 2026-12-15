import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'app.theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
	private readonly document = inject(DOCUMENT);
	private readonly media = this.document.defaultView?.matchMedia('(prefers-color-scheme: dark)');

	/**
	 * Indica si el sistema está en modo oscuro.
	 */
	private readonly isSystemDark = signal(this.media?.matches ?? false);

	/**
	 * Elección manual del tema por parte del usuario.
	 * Si el valor es nulo, significa que no ha elegido.
	 */
	private readonly userTheme = signal<Theme | null>(this.readSaved());

	/**
	 * Tema activo en la aplicación.
	 * La elección del usuario tiene prioridad sobre el sistema.
	 */
	readonly theme = computed<Theme>(
		() => this.userTheme() ?? (this.isSystemDark() ? 'dark' : 'light'),
	);

	/**
	 * Atajo para saber si el tema activo es oscuro.
	 */
	readonly isDark = computed<boolean>(() => this.theme() === 'dark');

	constructor() {
		// Sigue los cambios del sistema sin recargar la app.
		this.media?.addEventListener('change', (e) => this.isSystemDark.set(e.matches));

		// Expone el tema al CSS mediante `<html data-theme>`
		effect(() => {
			this.document.documentElement.setAttribute('data-theme', this.theme());
		});
	}

	toggle(): void {
		this.setUserTheme(this.theme() === 'dark' ? 'light' : 'dark');
	}

	setUserTheme(t: Theme): void {
		this.userTheme.set(t);
		try {
			localStorage.setItem(STORAGE_KEY, t);
		} catch {}
	}

	private readSaved(): Theme | null {
		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			return saved === 'dark' || saved === 'light' ? saved : null;
		} catch {
			return null;
		}
	}
}
