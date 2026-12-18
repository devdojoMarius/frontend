import { TestArgument } from './hooks/useTaskData';

export interface UnitTestCase {
  input: unknown[];
  output: TestArgument;
}

export interface UnitTestCaseOutput {
  input: unknown[];
  output: unknown;
}

export interface UnitTestResult {
  input: unknown[] | null;
  output: unknown;
  logs: string[];
  errors: { type: string; message?: string | null }[];
  compileTimeMs: number;
  runTimeMs: number;
  pass: boolean;
}
