import { z } from 'zod';

export type ArticleFormDataType = z.infer<typeof articleResourceSchema>;
export type GuidesFormDataType = z.infer<typeof guidesResourceSchema>;
export type FaqFormDataType = z.infer<typeof faqsResourceSchema>;

const noSpecialSymbols = /^[a-zA-Z0-9 ]*$/;

export const articleResourceSchema = z.object({
  postedBy: z.string(),
  category: z
    .array(z.any(), { message: 'thisFieldCannotBeEmpty' })
    .min(1, { message: 'thisFieldCannotBeEmpty' }),

  title: z
    .string()
    .min(4, { message: 'mustBeAtLeast4CharactersLong' })
    .max(100, 'mustBe100CharsOrLess')
    .refine((value) => /^(?!^\d+$).+/.test(value), {
      message: 'cannotOnlyContainNumericValues',
    }),
  description: z
    .string()
    .min(4, { message: 'mustBeAtLeast4CharactersLong' })
    .max(500, 'mustBe500CharsOrLess')
    .refine((value) => /^(?!^\d+$).+/.test(value), {
      message: 'cannotOnlyContainNumericValues',
    }),
  tags: z
    .array(z.any(), { message: 'relevantTagRequired' })
    .min(1, { message: 'relevantTagRequired' })
    .max(7, { message: 'maxAllowed7' }),
  files: z
    .string({ message: 'pleaseUploadFile' })
    .min(1, { message: 'pleaseUploadFile' }),
});

export const guidesResourceSchema = z.object({
  author: z.string().min(1, { message: 'authorRequired' }),
  title: z
    .string()
    .min(4, { message: 'mustBeAtLeast4CharactersLong' })
    .max(100, 'mustBe100CharsOrLess')
    .refine((value) => /^(?!^\d+$).+/.test(value), {
      message: 'cannotOnlyContainNumericValues',
    }),
  thumbnail: z.string().optional(),
  files: z
    .string({ message: 'pleaseUploadFile' })
    .min(1, { message: 'pleaseUploadFile' }),
});

export const faqsResourceSchema = z.object({
  title: z
    .string()
    .min(4, 'mustBeAtLeast4CharactersLong')
    .max(100, 'mustBe100CharsOrLess')
    .regex(noSpecialSymbols, 'cannotContainSpecialChars')
    .refine((value) => /^(?!^\d+$).+/.test(value), {
      message: 'cannotOnlyContainNumericValues',
    }),
  description: z
    .string()
    .min(4, 'mustBeAtLeast4CharactersLong')
    .max(500, 'mustBe500CharsOrLess')
    .regex(noSpecialSymbols, 'cannotContainSpecialChars')
    .refine((value) => /^(?!^\d+$).+/.test(value), {
      message: 'cannotOnlyContainNumericValues',
    }),
});
