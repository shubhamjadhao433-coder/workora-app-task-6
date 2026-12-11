// Persistent account storage in the browser (replacing expo-secure-store with localStorage + in-memory fallback).
import type { AccountRecord } from './accounts';

export const KEY = 'hello-again.account';

export interface AccountStore {
  getItemAsync: (key: string) => Promise<string | null>;
  setItemAsync: (key: string, value: string) => Promise<void>;
  deleteItemAsync: (key: string) => Promise<void>;
}

const memoryFallback = new Map<string, string>();

export const browserStore: AccountStore = {
  async getItemAsync(key: string): Promise<string | null> {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return memoryFallback.get(key) ?? null;
    }
  },
  async setItemAsync(key: string, value: string): Promise<void> {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      memoryFallback.set(key, value);
    }
  },
  async deleteItemAsync(key: string): Promise<void> {
    try {
      window.localStorage.removeItem(key);
    } catch {
      memoryFallback.delete(key);
    }
  },
};

export async function saveAccount(store: AccountStore, account: AccountRecord): Promise<void> {
  await store.setItemAsync(KEY, JSON.stringify(account));
}

export async function readAccount(store: AccountStore): Promise<AccountRecord | null> {
  try {
    const text = await store.getItemAsync(KEY);
    return text ? (JSON.parse(text) as AccountRecord) : null;
  } catch {
    return null;
  }
}

export async function deleteAccount(store: AccountStore): Promise<void> {
  await store.deleteItemAsync(KEY);
}
