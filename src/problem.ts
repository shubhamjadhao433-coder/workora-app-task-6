export function problemText(err: unknown): string {
  const message = String((err && typeof err === 'object' && 'message' in err ? (err as { message: unknown }).message : err) || err);
  if (/^TODO \d/.test(message)) return message;
  return 'Something went wrong. Please try again.';
}
