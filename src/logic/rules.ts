// Email and password validation rules for Hello Again.

export const MIN_LENGTH = 8;
export const MAX_LENGTH = 64;

export const COMMON = [
  '12345678', '123456789', '1234567890', '11111111', '00000000', '87654321', 'password', 'password1',
  'password123', 'passw0rd', 'qwerty123', 'qwertyuiop', 'iloveyou', 'abcd1234', 'abc12345', '1q2w3e4r',
  'sunshine', 'princess', 'football', 'baseball', 'welcome1', 'letmein1', 'admin123', 'india123',
  'india@123', 'krishna1', 'cricket1', 'computer', 'internet', 'whatever',
];

export function cleanEmail(text: string): string {
  return String(text ?? '').trim().toLowerCase();
}

export function checkEmail(text: string): string {
  const cleaned = cleanEmail(text);
  if (!cleaned) {
    return 'Enter your email address.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
    return 'Enter an email address like name@example.com.';
  }
  return '';
}

export function checkPassword(password: string, email = ''): string {
  if (password.length < MIN_LENGTH) {
    return `Use at least ${MIN_LENGTH} characters.`;
  }
  if (password.length > MAX_LENGTH) {
    return `Use ${MAX_LENGTH} characters or fewer.`;
  }
  const lower = password.toLowerCase();
  if (COMMON.includes(lower)) {
    return 'This password is too common. Choose one that is harder to guess.';
  }
  const emailName = cleanEmail(email).split('@')[0] ?? '';
  if (emailName.length >= 3 && lower.includes(emailName)) {
    return 'Do not put your email name in your password.';
  }
  return '';
}
