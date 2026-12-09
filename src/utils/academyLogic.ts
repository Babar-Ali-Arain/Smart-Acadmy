import type { CourseId } from '../data/courses';

export const STANDARD_COURSE_FEE = 2500;
export const DECEMBER_CULTURAL_FEE = 2000;
export const DECEMBER_DISCOUNT_AMOUNT = 500;

export interface CourseFeeBreakdown {
  courseId: CourseId;
  standardFee: number;
  discountAmount: number;
  finalFee: number;
  isDecemberOffer: boolean;
  offerLabel: string;
}

export interface RegistrationFormInput {
  fullName: string;
  fatherName: string;
  phone: string;
  email: string;
  education: string;
  shift: string;
  applyDecemberOffer: boolean;
}

export interface EnrollmentReceipt {
  id: string;
  courseId: CourseId;
  fullName: string;
  fatherName: string;
  phone: string;
  email: string;
  education: string;
  shift: string;
  standardFee: number;
  discountAmount: number;
  finalFee: number;
  offerLabel: string;
  campus: string;
  submittedAt: string;
}

export interface ContactFormInput {
  name: string;
  phone: string;
  email: string;
  courseInterest: string;
  message: string;
}

export interface ContactInquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  courseInterest: string;
  message: string;
  submittedAt: string;
}

export function isDecemberCulturalMonth(date: Date = new Date()): boolean {
  return date.getMonth() === 11;
}

export function calculateCourseFee(
  courseId: CourseId,
  applyDecemberOffer: boolean = true,
  date: Date = new Date(),
): CourseFeeBreakdown {
  const activeDecember = isDecemberCulturalMonth(date) && applyDecemberOffer;
  if (activeDecember) {
    return {
      courseId,
      standardFee: STANDARD_COURSE_FEE,
      discountAmount: DECEMBER_DISCOUNT_AMOUNT,
      finalFee: DECEMBER_CULTURAL_FEE,
      isDecemberOffer: true,
      offerLabel: 'December Cultural Discount (Rs. 500 Off)',
    };
  }
  return {
    courseId,
    standardFee: STANDARD_COURSE_FEE,
    discountAmount: 0,
    finalFee: STANDARD_COURSE_FEE,
    isDecemberOffer: false,
    offerLabel: 'Standard Course Fee',
  };
}

const PHONE_REGEX = /^(?:\+?92|0)?3\d{2}[- ]?\d{7}$|^\+?\d{10,13}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateRegistrationInput(
  input: RegistrationFormInput,
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 3) {
    errors.fullName = 'Please enter the student full name (at least 3 characters).';
  }
  if (!input.fatherName.trim() || input.fatherName.trim().length < 3) {
    errors.fatherName = "Please enter the father's / guardian's name.";
  }

  const normalizedPhone = input.phone.trim();
  if (!normalizedPhone || !PHONE_REGEX.test(normalizedPhone)) {
    errors.phone = 'Enter a valid phone number (e.g. 0300-1234567).';
  }

  const normalizedEmail = input.email.trim();
  if (!normalizedEmail || !EMAIL_REGEX.test(normalizedEmail)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!input.education.trim()) {
    errors.education = 'Please select your last qualification.';
  }

  if (!input.shift.trim()) {
    errors.shift = 'Please select a preferred class shift.';
  }

  return errors;
}

export function validateContactInput(
  input: ContactFormInput,
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.name.trim() || input.name.trim().length < 3) {
    errors.name = 'Please enter your full name (at least 3 characters).';
  }
  if (!input.phone.trim() || !PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = 'Enter a valid mobile number (e.g. 0300-1234567).';
  }
  if (input.email.trim() && !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Enter a valid email address or leave blank.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please enter your question or message (at least 10 characters).';
  }

  return errors;
}

export function createRegistrationReceipt(
  courseId: CourseId,
  input: RegistrationFormInput,
  date: Date = new Date(),
  sequenceSuffix: string = Math.floor(1000 + Math.random() * 9000).toString(),
): EnrollmentReceipt {
  const fee = calculateCourseFee(courseId, input.applyDecemberOffer, date);
  return {
    id: `SA-${courseId}-${sequenceSuffix}`,
    courseId,
    fullName: input.fullName.trim(),
    fatherName: input.fatherName.trim(),
    phone: input.phone.trim(),
    email: input.email.trim(),
    education: input.education.trim(),
    shift: input.shift.trim(),
    standardFee: fee.standardFee,
    discountAmount: fee.discountAmount,
    finalFee: fee.finalFee,
    offerLabel: fee.offerLabel,
    campus: "Civic Center, 2nd Floor, Khairpur Mir's",
    submittedAt: date.toISOString(),
  };
}
