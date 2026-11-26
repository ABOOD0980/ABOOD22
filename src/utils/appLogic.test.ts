import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEVELOPER_PROFILE,
  getTranslation,
  toggleLanguage,
} from './i18n';
import {
  claimDiscountSpot,
  DISCOUNT_CODE,
  DISCOUNT_PERCENT,
  MAX_DISCOUNT_SPOTS,
} from './offer';
import {
  formatTelHref,
  validateNewsletterEmail,
  validateProjectBrief,
} from './validation';

test('toggleLanguage switches cleanly between en and ar', () => {
  assert.equal(toggleLanguage('en'), 'ar');
  assert.equal(toggleLanguage('ar'), 'en');
});

test('translations expose bilingual developer details and phone number', () => {
  const en = getTranslation('en');
  const ar = getTranslation('ar');

  assert.equal(en.dir, 'ltr');
  assert.equal(ar.dir, 'rtl');
  assert.equal(en.developer.nameEn, 'Eng. Abdalrhmin Altamaky');
  assert.equal(en.developer.nameAr, 'المهندس عبد الرحمن التمكي');
  assert.equal(en.developer.phone, '0980496428');
  assert.equal(ar.developer.phone, '0980496428');
  assert.equal(en.developer.email, 'altamakyabood@gmail.com');
  assert.equal(ar.developer.email, 'altamakyabood@gmail.com');
  assert.equal(DEVELOPER_PROFILE.phone, '0980496428');
  assert.equal(DEVELOPER_PROFILE.email, 'altamakyabood@gmail.com');
  assert.ok(en.footer.bottom.copyright.includes('Eng. Abdalrhmin Altamaky'));
  assert.ok(ar.footer.bottom.copyright.includes('المهندس عبد الرحمن التمكي'));
  assert.equal(en.showcase.services.length, 3);
  assert.equal(ar.showcase.services.length, 3);
  assert.ok(en.showcase.services[0].title.includes('Professional Websites'));
  assert.ok(ar.showcase.services[0].title.includes('بناء المواقع الاحترافية'));
  assert.ok(en.offer.title.includes('20%'));
  assert.ok(ar.offer.title.includes('20%'));
});

test('claimDiscountSpot decrements from 10 once per subscriber and caps at 0', () => {
  assert.equal(DISCOUNT_PERCENT, 20);
  assert.equal(MAX_DISCOUNT_SPOTS, 10);

  const first = claimDiscountSpot(10, false);
  assert.equal(first.claimed, true);
  assert.equal(first.nextRemaining, 9);
  assert.equal(first.code, DISCOUNT_CODE);

  const repeatSameUser = claimDiscountSpot(9, true);
  assert.equal(repeatSameUser.claimed, true);
  assert.equal(repeatSameUser.nextRemaining, 9);

  const soldOut = claimDiscountSpot(0, false);
  assert.equal(soldOut.claimed, false);
  assert.equal(soldOut.nextRemaining, 0);
});

test('validateNewsletterEmail rejects empty and malformed addresses', () => {
  assert.equal(validateNewsletterEmail('', 'en').valid, false);
  assert.equal(validateNewsletterEmail('invalid-email', 'en').valid, false);
  assert.equal(validateNewsletterEmail('   ', 'ar').valid, false);
  assert.equal(validateNewsletterEmail('jane@shipcraft.example', 'en').valid, true);
  assert.equal(validateNewsletterEmail('alex@shipcraft.example', 'ar').valid, true);
});

test('validateProjectBrief requires platform, brief description, and valid email', () => {
  assert.equal(
    validateProjectBrief('My app', 'alex@shipcraft.example', [], 'en').valid,
    false
  );
  assert.equal(
    validateProjectBrief('Hi', 'alex@shipcraft.example', ['Web App'], 'en').valid,
    false
  );
  assert.equal(
    validateProjectBrief('Invoice tracker app', 'bad', ['App Store'], 'en').valid,
    false
  );
  assert.equal(
    validateProjectBrief(
      'Invoice tracker with offline sync',
      'alex@shipcraft.example',
      ['App Store', 'Web App'],
      'en'
    ).valid,
    true
  );
});

test('formatTelHref produces clean tel URI', () => {
  assert.equal(formatTelHref('0980496428'), 'tel:0980496428');
});
