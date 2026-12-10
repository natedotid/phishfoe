/** Fathom site ID. Empty means no analytics script is included. Set at build time. */
export const FATHOM_SITE_ID: string = import.meta.env.VITE_FATHOM_SITE_ID ?? '';

/** Form endpoint for the contact form (Formspree). Empty means the form is hidden. Set at build time. */
export const CONTACT_FORM_ENDPOINT: string = import.meta.env.VITE_CONTACT_FORM_ENDPOINT ?? '';
