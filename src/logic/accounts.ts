// Account creation and login verification using salted SHA-256 hashes (never storing plaintext passwords).
import { cleanEmail } from './rules';

export const WRONG = 'The email or the password is not right.';
export const NO_ACCOUNT = 'There is no account stored here yet. Sign up first.';

export interface AccountRecord {
  email: string;
  salt: string;
  hash: string;
  createdAt: string;
}

export type HashFn = (text: string) => Promise<string>;
export type RandomBytesFn = (count: number) => Uint8Array;

export function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function hashPassword(password: string, salt: string, hashFn: HashFn): Promise<string> {
  return hashFn(`${salt}:${password}`);
}

export async function makeAccount(
  email: string,
  password: string,
  {
    randomBytes,
    hashFn,
    now = new Date(),
  }: { randomBytes: RandomBytesFn; hashFn: HashFn; now?: Date },
): Promise<AccountRecord> {
  const salt = toHex(randomBytes(16));
  const hash = await hashPassword(password, salt, hashFn);
  return {
    email: cleanEmail(email),
    salt,
    hash,
    createdAt: now.toISOString(),
  };
}

export async function checkLogin(
  account: AccountRecord | null,
  email: string,
  password: string,
  hashFn: HashFn,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!account) {
    return { ok: false, error: NO_ACCOUNT };
  }
  const hash = await hashPassword(password, account.salt, hashFn);
  if (cleanEmail(email) !== account.email || hash !== account.hash) {
    return { ok: false, error: WRONG };
  }
  return { ok: true };
}
