export const BRAND = "codillylab";

export const EMAIL = "yacine.silem.dev@gmail.com";

// TODO: Replace with real production WhatsApp number (E.164 digits without +)
export const WHATSAPP_NUMBER = "213550000000";

export const GITHUB_URL = "https://github.com/enicays";

// TODO: Replace with real LinkedIn profile URL
export const LINKEDIN_URL = "https://linkedin.com";

export const TECH_STACK = "NEXT.JS · SUPABASE · FIREBASE · TAILWIND · SLICK-PAY";

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
