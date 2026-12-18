export function formatArguments(arg: unknown): string {
  if (typeof arg === 'string') {
    return `"${arg}"`;
  }
  if (typeof arg === 'object' && arg !== null) {
    return JSON.stringify(arg);
  }
  return String(arg);
}
