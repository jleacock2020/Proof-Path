/**
 * Strip HTML tags and null bytes from a string to prevent stored XSS
 * and common injection payloads.
 */
export function sanitizeString(value: string): string {
  return value
    .replace(/<[^>]*>/g, '')      // strip HTML tags
    .replace(/\0/g, '')           // strip null bytes
    .trim();
}

/**
 * Recursively sanitize all string leaves of a plain object / array.
 * Non-string primitives are passed through unchanged.
 */
export function sanitizeObject<T>(obj: T): T {
  if (typeof obj === 'string') return sanitizeString(obj) as unknown as T;
  if (Array.isArray(obj)) return obj.map(sanitizeObject) as unknown as T;
  if (obj !== null && typeof obj === 'object') {
    return Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [k, sanitizeObject(v)])
    ) as T;
  }
  return obj;
}

/**
 * Format a Zod parse error into a user-friendly message without
 * exposing internal schema details.
 */
export function formatZodError(error: { issues?: Array<{ path: (string | number)[]; message: string }> }): string {
  const issues = error.issues ?? [];
  if (issues.length === 0) return 'Invalid request';
  return issues
    .map(issue => {
      const field = issue.path.join('.') || 'request';
      return `${field}: ${issue.message}`;
    })
    .join('; ');
}
