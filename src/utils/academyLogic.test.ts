import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCourseFee,
  createRegistrationReceipt,
  isDecemberCulturalMonth,
  validateContactInput,
  validateRegistrationInput,
} from './academyLogic';

test('December Cultural Discount applies only in December', () => {
  const decDate = new Date('2026-12-08T10:00:00Z');
  const janDate = new Date('2026-01-15T10:00:00Z');

  assert.equal(isDecemberCulturalMonth(decDate), true);
  assert.equal(isDecemberCulturalMonth(janDate), false);

  const decFee = calculateCourseFee('DIT', true, decDate);
  assert.equal(decFee.standardFee, 2500);
  assert.equal(decFee.discountAmount, 500);
  assert.equal(decFee.finalFee, 2000);
  assert.equal(decFee.isDecemberOffer, true);

  const janFee = calculateCourseFee('CIT', true, janDate);
  assert.equal(janFee.standardFee, 2500);
  assert.equal(janFee.discountAmount, 0);
  assert.equal(janFee.finalFee, 2500);
  assert.equal(janFee.isDecemberOffer, false);
});

test('validateRegistrationInput catches missing or malformed fields and passes valid input', () => {
  const invalidErrors = validateRegistrationInput({
    fullName: 'Al',
    fatherName: '',
    phone: '123',
    email: 'invalid-email',
    education: '',
    shift: '',
    applyDecemberOffer: true,
  });

  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.fatherName);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.education);
  assert.ok(invalidErrors.shift);

  const validErrors = validateRegistrationInput({
    fullName: 'Babar Ali Arain',
    fatherName: 'Ghulam Mustafa',
    phone: '0300-3142500',
    email: 'babar@example.com',
    education: 'Intermediate',
    shift: 'Morning Shift (9:00 AM – 11:00 AM)',
    applyDecemberOffer: true,
  });

  assert.deepEqual(validErrors, {});
});

test('createRegistrationReceipt generates accurate fee and campus receipt', () => {
  const decDate = new Date('2026-12-08T10:00:00Z');
  const receipt = createRegistrationReceipt(
    'OAT',
    {
      fullName: 'Sanaullah Wassan',
      fatherName: 'Abdul Karim',
      phone: '03011234567',
      email: 'sanaullah@example.com',
      education: 'Matriculation',
      shift: 'Evening Shift (6:00 PM – 7:30 PM)',
      applyDecemberOffer: true,
    },
    decDate,
    '4242',
  );

  assert.equal(receipt.id, 'SA-OAT-4242');
  assert.equal(receipt.finalFee, 2000);
  assert.equal(receipt.standardFee, 2500);
  assert.equal(receipt.discountAmount, 500);
  assert.equal(receipt.campus, "Civic Center, 2nd Floor, Khairpur Mir's");
});

test('validateContactInput validates required fields and optional email', () => {
  const bad = validateContactInput({
    name: '',
    phone: 'abc',
    email: 'bad',
    courseInterest: 'DIT',
    message: 'Hi',
  });
  assert.ok(bad.name);
  assert.ok(bad.phone);
  assert.ok(bad.email);
  assert.ok(bad.message);

  const good = validateContactInput({
    name: 'Aisha Bhutto',
    phone: '03331234567',
    email: '',
    courseInterest: 'CIT',
    message: 'When does the next morning CIT batch begin at Civic Center?',
  });
  assert.deepEqual(good, {});
});
