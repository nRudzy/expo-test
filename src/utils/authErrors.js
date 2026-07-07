export function getAuthErrorMessage(error) {
    const message = error?.message || String(error || '');

    if (
        message.includes('Network request failed') ||
        message.includes('Failed to fetch') ||
        message.includes('NetworkError')
    ) {
        return "Impossible de joindre le projet Supabase configure. Verifie l'URL et la cle anon dans src/services/supabase.js, ou que le projet Supabase existe encore.";
    }

    return message || 'Une erreur inconnue est survenue.';
}
