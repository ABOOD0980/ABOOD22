import type { Language } from './i18n';

export interface ValidationResult {
  valid: boolean;
  error: string | null;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateNewsletterEmail(email: string, lang: Language): ValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return {
      valid: false,
      error:
        lang === 'ar'
          ? 'يرجى إدخال البريد الإلكتروني أولاً.'
          : 'Please enter an email address.',
    };
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return {
      valid: false,
      error:
        lang === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.',
    };
  }
  return { valid: true, error: null };
}

export function validateProjectBrief(
  idea: string,
  email: string,
  platforms: string[],
  lang: Language
): ValidationResult {
  if (platforms.length === 0) {
    return {
      valid: false,
      error:
        lang === 'ar'
          ? 'اختر منصة واحدة على الأقل.'
          : 'Select at least one target platform.',
    };
  }
  if (idea.trim().length < 6) {
    return {
      valid: false,
      error:
        lang === 'ar'
          ? 'اكتب وصفاً مختصراً لفكرتك (6 أحرف على الأقل).'
          : 'Describe your app idea in at least 6 characters.',
    };
  }
  return validateNewsletterEmail(email, lang);
}

export function formatTelHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '');
  return `tel:${digits}`;
}
