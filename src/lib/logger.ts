type Level = 'info' | 'warn' | 'error';

// One JSON line per entry so Vercel Runtime Logs can search/filter by field.
export function log(level: Level, msg: string, fields: Record<string, unknown> = {}) {
  const line = JSON.stringify({ level, msg, ...fields });
  (level === 'error' ? console.error : level === 'warn' ? console.warn : console.log)(line);
}

export function errorFields(err: unknown) {
  return err instanceof Error
    ? { error: err.message, stack: err.stack }
    : { error: String(err) };
}
