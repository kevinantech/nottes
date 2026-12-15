export type Language = 'es' | 'en';

const es = {
	'app.name': 'Nottes',
	'common.theme.toDark': 'Cambiar a tema oscuro',
	'common.theme.toLight': 'Cambiar a tema claro',
	'common.language.label': 'Idioma',
	'common.language.es': 'Español',
	'common.language.en': 'English',
	'common.loading': 'Cargando...',
	'common.logout': 'Cerrar sesión',

	'auth.brandTagline': 'Tu espacio de trabajo para proyectos y tareas.',
	'auth.login.title': 'Inicia sesión en tu cuenta',
	'auth.login.subtitle': 'Organiza tus proyectos y tareas en un solo lugar.',
	'auth.login.emailLabel': 'Correo electrónico',
	'auth.login.emailPlaceholder': 'Ingresa tu dirección de correo electrónico...',
	'auth.login.passwordLabel': 'Contraseña',
	'auth.login.passwordPlaceholder': 'Ingresa tu contraseña...',
	'auth.login.submit': 'Continuar',
	'auth.login.submitting': 'Iniciando sesión...',
	'auth.login.noAccount': '¿Eres un usuario nuevo?',
	'auth.login.goToRegister': 'Regístrate',

	'auth.register.title': 'Crea tu cuenta en Nottes',
	'auth.register.subtitle': 'Empieza a gestionar proyectos con tu equipo en segundos.',
	'auth.register.nameLabel': 'Nombre completo',
	'auth.register.namePlaceholder': 'Ingresa tu nombre...',
	'auth.register.emailLabel': 'Correo electrónico',
	'auth.register.emailPlaceholder': 'nombre@empresa.com',
	'auth.register.passwordLabel': 'Contraseña',
	'auth.register.passwordPlaceholder': 'Mínimo 8 caracteres...',
	'auth.register.confirmPasswordLabel': 'Confirmar contraseña',
	'auth.register.confirmPasswordPlaceholder': 'Repite tu contraseña...',
	'auth.register.submit': 'Crear cuenta',
	'auth.register.submitting': 'Creando cuenta...',
	'auth.register.hasAccount': '¿Ya tienes una cuenta?',
	'auth.register.goToLogin': 'Inicia sesión',
	'auth.legal': 'Al continuar, aceptas organizar tu trabajo de forma clara y minimalista.',

	'auth.errors.required': 'Este campo es obligatorio.',
	'auth.errors.email': 'Ingresa un correo electrónico válido.',
	'auth.errors.minLength': 'Debe tener al menos 8 caracteres.',
	'auth.errors.passwordMismatch': 'Las contraseñas no coinciden.',
	'auth.errors.unexpected': 'No se pudo conectar con el servidor. Verifica tu endpoint GraphQL.',

	'layout.nav.projects': 'Proyectos',
	'layout.nav.tasks': 'Tareas',
	'layout.nav.members': 'Miembros',
	'layout.workspace': 'Espacio de trabajo',

	'projects.title': 'Proyectos',
	'projects.subtitle': 'Aquí aparecerán tus proyectos y tableros de tareas.',
	'projects.emptyTitle': 'Tu espacio está listo',
	'projects.emptyBody':
		'La autenticación, el tema claro/oscuro y el idioma ES/EN ya están configurados. El siguiente paso es conectar tus queries de proyectos y tareas.',
};

export type TranslationKey = keyof typeof es;

const en: Record<TranslationKey, string> = {
	'app.name': 'Nottes',
	'common.theme.toDark': 'Switch to dark mode',
	'common.theme.toLight': 'Switch to light mode',
	'common.language.label': 'Language',
	'common.language.es': 'Español',
	'common.language.en': 'English',
	'common.loading': 'Loading...',
	'common.logout': 'Log out',

	'auth.brandTagline': 'Your workspace for projects and tasks.',
	'auth.login.title': 'Log in to your account',
	'auth.login.subtitle': 'Organize your projects and tasks in one place.',
	'auth.login.emailLabel': 'Email',
	'auth.login.emailPlaceholder': 'Enter your email address...',
	'auth.login.passwordLabel': 'Password',
	'auth.login.passwordPlaceholder': 'Enter your password...',
	'auth.login.submit': 'Continue',
	'auth.login.submitting': 'Signing in...',
	'auth.login.noAccount': 'New to Nottes?',
	'auth.login.goToRegister': 'Sign up',

	'auth.register.title': 'Create your Nottes account',
	'auth.register.subtitle': 'Start managing projects with your team in seconds.',
	'auth.register.nameLabel': 'Full name',
	'auth.register.namePlaceholder': 'Enter your name...',
	'auth.register.emailLabel': 'Email',
	'auth.register.emailPlaceholder': 'name@company.com',
	'auth.register.passwordLabel': 'Password',
	'auth.register.passwordPlaceholder': 'At least 8 characters...',
	'auth.register.confirmPasswordLabel': 'Confirm password',
	'auth.register.confirmPasswordPlaceholder': 'Repeat your password...',
	'auth.register.submit': 'Create account',
	'auth.register.submitting': 'Creating account...',
	'auth.register.hasAccount': 'Already have an account?',
	'auth.register.goToLogin': 'Log in',
	'auth.legal': 'By continuing, you agree to keep your workflow focused and minimal.',

	'auth.errors.required': 'This field is required.',
	'auth.errors.email': 'Please enter a valid email address.',
	'auth.errors.minLength': 'Must be at least 8 characters.',
	'auth.errors.passwordMismatch': 'Passwords do not match.',
	'auth.errors.unexpected': 'Could not reach the server. Check your GraphQL endpoint.',

	'layout.nav.projects': 'Projects',
	'layout.nav.tasks': 'Tasks',
	'layout.nav.members': 'Members',
	'layout.workspace': 'Workspace',

	'projects.title': 'Projects',
	'projects.subtitle': 'Your projects and task boards will live here.',
	'projects.emptyTitle': 'Your workspace is ready',
	'projects.emptyBody':
		'Authentication, light/dark themes, and ES/EN i18n are ready. Next up is wiring your projects and tasks GraphQL queries.',
};

export const TRANSLATIONS: Record<Language, Record<TranslationKey, string>> = { es, en };
