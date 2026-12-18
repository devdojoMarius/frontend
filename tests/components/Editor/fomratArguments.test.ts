import { describe, it, expect } from 'vitest';
import { formatArguments } from '../../../src/components/Code/CodeUtils';

describe('formatArguments', () => {
  it('wraps string values in double quotes', () => {
    expect(formatArguments('hello')).toBe('"hello"');
    expect(formatArguments('123')).toBe('"123"');
  });

  it('returns JSON string for non-null objects', () => {
    expect(formatArguments({ a: 1, b: 'x' })).toBe('{"a":1,"b":"x"}');
    expect(formatArguments([1, 2, 3])).toBe('[1,2,3]');
  });

  it('returns "null" for null value', () => {
    expect(formatArguments(null)).toBe('null');
  });

  it('returns stringified number values', () => {
    expect(formatArguments(42)).toBe('42');
    expect(formatArguments(3.14)).toBe('3.14');
  });

  it('returns stringified boolean values', () => {
    expect(formatArguments(true)).toBe('true');
    expect(formatArguments(false)).toBe('false');
  });

  it('returns stringified undefined', () => {
    expect(formatArguments(undefined)).toBe('undefined');
  });

  it('returns stringified symbol values', () => {
    const symbol = Symbol('sym');
    expect(formatArguments(symbol)).toBe(symbol.toString());
  });

  it('returns stringified function', () => {
    const fn = function hello(): void {
      // function body for test
    };
    expect(formatArguments(fn)).toBe(fn.toString());
  });
});
