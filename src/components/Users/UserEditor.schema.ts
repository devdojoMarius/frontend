import { z } from 'zod';
import { UserRoles } from '../../types';

export const createUserSchema = (
  t: (key: string, options?: unknown) => string,
  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
) => {
  return z.object({
    role: z.nativeEnum(UserRoles, {
      errorMap: () => ({ message: t('error.task.difficulty.required') }),
    }),
  });
};

export type FormDataUserRoleEditorType = z.infer<
  ReturnType<typeof createUserSchema>
>;
