import { z } from 'zod';
import { createTaskSchema } from '../components/TaskEditor/TaskEditor.schema';

export type FormDataTaskEditorType = z.infer<
  ReturnType<typeof createTaskSchema>
>;
