import { z } from 'zod';
import { TaskDifficulty } from '../../types';

/* eslint-disable @typescript-eslint/explicit-function-return-type */
export const createTaskSchema = (
  t: (key: string, options?: unknown) => string,
) => {
  const unitTestSchema = z.object({
    input: z
      .array(
        z.object({
          type: z.literal('INPUT'),
          value: z.any().refine((val) => val !== undefined && val !== null, {
            message: t('error.task.inputValue.required'),
          }),
        }),
      )
      .min(1, t('error.task.inputTypes.atLeastOne')),
    output: z.union([
      z.object({
        type: z.literal('OUTPUT'),
        value: z.any().refine((val) => val !== undefined && val !== null, {
          message: t('error.task.outputValue.required'),
        }),
      }),
      z.object({
        type: z.literal('THROWABLE'),
        variant: z.string().nonempty(t('error.task.variant.required')),
        value: z.string().nonempty(t('error.task.value.required')),
      }),
    ]),
  });

  return z.object({
    title: z
      .string()
      .min(3, t('error.task.title.minLength', { minLength: 3 }))
      .max(30, t('error.task.title.maxLength', { maxLength: 30 })),
    description: z
      .string()
      .min(10, t('error.task.description.minLength', { minLength: 10 }))
      .max(1000, t('error.task.description.maxLength', { maxLength: 1000 })),
    difficulty: z.nativeEnum(TaskDifficulty, {
      errorMap: () => ({ message: t('error.task.difficulty.required') }),
    }),
    tags: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/, {
            message: t('error.task.tags.invalidFormat'),
          })
          .max(20, {
            message: t('error.task.tags.maxLength', { maxLength: 20 }),
          }),
      )
      .refine(
        (items) =>
          new Set(items.map((item) => item.toLowerCase())).size ===
          items.length,
        {
          message: t('error.task.tags.unique'),
        },
      )
      .optional(),
    template: z.string(),
    complete: z.string(),
    unitTests: z
      .array(unitTestSchema)
      .min(0, t('error.task.unitTests.atLeastOne')),
    active: z.boolean(),
  });
};
/* eslint-enable @typescript-eslint/explicit-function-return-type */
