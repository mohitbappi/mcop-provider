import { EMAIL_REGEX } from '@/utils/constants';
import { z } from 'zod';

export type FormDataType = z.infer<typeof profileSchema>;
export type SecurityFormDataType = z.infer<typeof securitySchema>;
export type ForgotPasswordSchemaFormDataType = z.infer<
  typeof forgotPasswordSchema
>;
export type ResetPasswordSchemaFormDataType = z.infer<
  typeof resetPasswordSchema
>;
export type EditPocSchemaFormDataType = z.infer<typeof editPocSchema>;
export type EditPhysicianSchemaFormDataType = z.infer<
  typeof editPhysicianSchema
>;
export type EditSubstituteSchemaFormDataType = z.infer<
  typeof editSubstituteSchema
>;

export const profileSchema = z.object({
  firstName: z
    .string()
    .min(1, { message: 'firstNameRequired' })
    .min(2, { message: 'firstNameBetween' })
    .max(40, { message: 'firstNameBetween' })
    .regex(/^[^\d]*$/, { message: 'firstNameOnlyLetters' }),
  lastName: z
    .string()
    .min(1, { message: 'lastNameRequired' })
    .min(2, { message: 'lastNameBetween' })
    .max(40, { message: 'lastNameBetween' })
    .regex(/^[^\d]*$/, { message: 'lastNameOnlyLetters' }),
  bio: z
    .string()
    .min(1, { message: 'bioRequired' })
    .min(50, { message: 'bioBetween' })
    .max(500, { message: 'bioBetween' }),
});

export const securitySchema = z
  .object({
    userName: z
      .string()
      .min(1, { message: 'userNameRequired' })
      .regex(new RegExp('^[a-zA-Z]*$', 'u'), { message: 'userNameOnlyLetters' })
      .min(4, { message: 'userNameBetween' })
      .max(40, { message: 'userNameBetween' }),
    password: z.string().refine((val) => val.trim().replace(' ', '') === val, {
      message: 'yourPasswordCantStart',
    }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'passwordDoesNotMatch',
    path: ['confirmPassword'],
  });

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, { message: 'emailRequired' })
    .regex(EMAIL_REGEX, { message: 'enterValidEmail' })
    .max(50, { message: 'enterValidEmail' }),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8)
      .regex(/.*\d.*/)
      .regex(/[A-Z]/)
      .regex(/[a-z]/)
      .regex(/[@!$%^&(*){.}!#?]/),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'passwordDoesNotMatch',
    path: ['confirmPassword'],
  });

export const editPocSchema = z
  .object({
    firstName: z
      .string({ message: 'firstNameRequired' })
      .min(1, { message: 'firstNameRequired' })
      .min(2, { message: 'firstNameBetween' })
      .max(40, { message: 'firstNameBetween' })
      .regex(/^[^\d]*$/, { message: 'firstNameOnlyLetters' }),
    lastName: z
      .string({ message: 'lastNameRequired' })
      .min(1, { message: 'lastNameRequired' })
      .min(2, { message: 'lastNameBetween' })
      .max(40, { message: 'lastNameBetween' })
      .regex(/^[^\d]*$/, { message: 'lastNameOnlyLetters' }),
    gender: z
      .string({ message: 'selectValidInput' })
      .min(1, { message: 'selectValidInput' }),
    dob: z
      .string({ message: 'selectValidInput' })
      .min(1, { message: 'selectValidInput' }),
    primaryContactNumber: z
      .string({ message: 'primaryContactNumberRequired' })
      .min(1, { message: 'primaryContactNumberRequired' })
      .regex(/^\d{10}$/, { message: 'validPrimaryContactNumber' }),
    primaryEmail: z
      .string({ message: 'primaryEmailRequired' })
      .min(1, { message: 'primaryEmailRequired' })
      .regex(EMAIL_REGEX, { message: 'validPrimaryEmail' })
      .max(50, { message: 'validPrimaryEmail' }),
    secondaryContactNumber: z
      .string({ message: 'secondaryContactNumberRequired' })
      .min(1, { message: 'secondaryContactNumberRequired' })
      .regex(/^\d{10}$/, { message: 'validSecondaryContactNumber' }),
    secondaryEmail: z
      .string({ message: 'secondaryEmailRequired' })
      .min(1, { message: 'secondaryEmailRequired' })
      .regex(EMAIL_REGEX, { message: 'validSecondaryEmail' })
      .max(50, { message: 'validSecondaryEmail' }),
    assignedPatients: z.optional(z.any()),
    pocAssignedUnder: z
      .array(z.any(), { message: 'selectValidInput' })
      .min(1, { message: 'selectValidInput' }),
  })
  .refine((data) => data.secondaryContactNumber !== data.primaryContactNumber, {
    message: 'cannotSamePrimaryContact',
    path: ['secondaryContactNumber'],
  })
  .refine(
    (data) =>
      data.secondaryEmail.toLowerCase() !== data.primaryEmail.toLowerCase(),
    {
      message: 'cannotSamePrimaryEmail',
      path: ['secondaryEmail'],
    },
  );

export const editSubstituteSchema = z
  .object({
    firstName: z
      .string({ message: 'firstNameRequired' })
      .min(1, { message: 'firstNameRequired' })
      .min(2, { message: 'firstNameBetween' })
      .max(40, { message: 'firstNameBetween' })
      .regex(/^[^\d]*$/, { message: 'firstNameOnlyLetters' }),
    lastName: z
      .string({ message: 'lastNameRequired' })
      .min(1, { message: 'lastNameRequired' })
      .min(2, { message: 'lastNameBetween' })
      .max(40, { message: 'lastNameBetween' })
      .regex(/^[^\d]*$/, { message: 'lastNameOnlyLetters' }),
    bio: z
      .string({ message: 'bioRequired' })
      .min(1, { message: 'bioRequired' })
      .min(50, { message: 'bioBetween' })
      .max(500, { message: 'bioBetween' }),
    gender: z
      .string({ message: 'selectValidInput' })
      .min(1, { message: 'selectValidInput' }),
    dob: z
      .string({ message: 'selectValidInput' })
      .min(1, { message: 'selectValidInput' }),
    primaryContactNumber: z
      .string({ message: 'primaryContactNumberRequired' })
      .min(1, { message: 'primaryContactNumberRequired' })
      .regex(/^\d{10}$/, { message: 'validPrimaryContactNumber' }),
    primaryEmail: z
      .string({ message: 'primaryEmailRequired' })
      .min(1, { message: 'primaryEmailRequired' })
      .regex(EMAIL_REGEX, { message: 'validPrimaryEmail' })
      .max(50, { message: 'validPrimaryEmail' }),
    secondaryContactNumber: z
      .string({ message: 'secondaryContactNumberRequired' })
      .min(1, { message: 'secondaryContactNumberRequired' })
      .regex(/^\d{10}$/, { message: 'validSecondaryContactNumber' }),
    secondaryEmail: z
      .string({ message: 'secondaryEmailRequired' })
      .min(1, { message: 'secondaryEmailRequired' })
      .regex(EMAIL_REGEX, { message: 'validSecondaryEmail' })
      .max(50, { message: 'validSecondaryEmail' }),
    practice: z
      .string({ message: 'selectValidInput' })
      .min(1, { message: 'selectValidInput' }),
    shiftDays: z
      .array(z.any(), { message: 'selectValidInput' })
      .min(1, { message: 'selectValidInput' }),
    substitutingFor: z
      .array(z.any(), { message: 'selectValidInput' })
      .min(1, { message: 'selectValidInput' }),
    startTime: z
      .string({ message: 'selectValidInput' })
      .min(1, { message: 'selectValidInput' }),
    endTime: z
      .string({ message: 'selectValidInput' })
      .min(1, { message: 'selectValidInput' }),
  })
  .refine((data) => data.secondaryContactNumber !== data.primaryContactNumber, {
    message: 'cannotSamePrimaryContact',
    path: ['secondaryContactNumber'],
  })
  .refine(
    (data) =>
      data.secondaryEmail.toLowerCase() !== data.primaryEmail.toLowerCase(),
    {
      message: 'cannotSamePrimaryEmail',
      path: ['secondaryEmail'],
    },
  );

export const editPhysicianSchema = z
  .object({
    firstName: z
      .string({ message: 'firstNameRequired' })
      .min(1, { message: 'firstNameRequired' })
      .min(2, { message: 'firstNameBetween' })
      .max(40, { message: 'firstNameBetween' })
      .regex(/^[^\d]*$/, { message: 'firstNameOnlyLetters' }),
    bio: z
      .string({ message: 'bioRequired' })
      .min(1, { message: 'bioRequired' })
      .min(50, { message: 'bioBetween' })
      .max(500, { message: 'bioBetween' }),
    lastName: z
      .string({ message: 'lastNameRequired' })
      .min(1, { message: 'lastNameRequired' })
      .min(2, { message: 'lastNameBetween' })
      .max(40, { message: 'lastNameBetween' })
      .regex(/^[^\d]*$/, { message: 'lastNameOnlyLetters' }),
    gender: z
      .string({ message: 'selectValidInput' })
      .min(1, { message: 'selectValidInput' }),
    dob: z
      .string({ message: 'selectValidInput' })
      .min(1, { message: 'selectValidInput' }),
    primaryContactNumber: z
      .string({ message: 'primaryContactNumberRequired' })
      .min(1, { message: 'primaryContactNumberRequired' })
      .regex(/^\d{10}$/, { message: 'validPrimaryContactNumber' }),
    primaryEmail: z
      .string({ message: 'primaryEmailRequired' })
      .min(1, { message: 'primaryEmailRequired' })
      .regex(EMAIL_REGEX, { message: 'validPrimaryEmail' })
      .max(50, { message: 'validPrimaryEmail' }),
    secondaryContactNumber: z
      .string({ message: 'secondaryContactNumberRequired' })
      .min(1, { message: 'secondaryContactNumberRequired' })
      .regex(/^\d{10}$/, { message: 'validSecondaryContactNumber' }),
    secondaryEmail: z
      .string({ message: 'secondaryEmailRequired' })
      .min(1, { message: 'secondaryEmailRequired' })
      .regex(EMAIL_REGEX, { message: 'validSecondaryEmail' })
      .max(50, { message: 'validSecondaryEmail' }),
    assignedPatients: z.optional(z.any()),
    assignSubordinates: z.optional(z.any()),
    practice: z
      .string({ message: 'selectValidInput' })
      .min(1, { message: 'selectValidInput' }),
  })
  .refine((data) => data.secondaryContactNumber !== data.primaryContactNumber, {
    message: 'cannotSamePrimaryContact',
    path: ['secondaryContactNumber'],
  })
  .refine(
    (data) =>
      data.secondaryEmail.toLowerCase() !== data.primaryEmail.toLowerCase(),
    {
      message: 'cannotSamePrimaryEmail',
      path: ['secondaryEmail'],
    },
  );
