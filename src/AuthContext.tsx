import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { checkLogin, makeAccount, toHex } from './logic/accounts';
import { browserStore, deleteAccount, readAccount, saveAccount } from './logic/store';

interface AuthContextValue {
  user: string | null;
  hasAccount: boolean;
  ready: boolean;
  signUp: (email: string, password: string) => Promise<void>;
  logIn: (email: string, password: string) => Promise<string>;
  logOut: () => void;
  removeAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

async function sha256(text: string): Promise<string> {
  const encoded = new TextEncoder().encode(text);
  const digest = await window.crypto.subtle.digest('SHA-256', encoded);
  return toHex(new Uint8Array(digest));
}

function getRandomBytes(count: number): Uint8Array {
  return window.crypto.getRandomValues(new Uint8Array(count));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(null);
  const [hasAccount, setHasAccount] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    readAccount(browserStore).then((account) => {
      if (!live) return;
      setHasAccount(Boolean(account));
      setReady(true);
    });
    return () => {
      live = false;
    };
  }, []);

  const value: AuthContextValue = {
    user,
    hasAccount,
    ready,
    async signUp(email: string, password: string) {
      const account = await makeAccount(email, password, {
        randomBytes: getRandomBytes,
        hashFn: sha256,
      });
      await saveAccount(browserStore, account);
      setHasAccount(true);
      setUser(account.email);
    },
    async logIn(email: string, password: string) {
      const account = await readAccount(browserStore);
      const result = await checkLogin(account, email, password, sha256);
      if (!result.ok) return result.error;
      if (account) setUser(account.email);
      return '';
    },
    logOut() {
      setUser(null);
    },
    async removeAccount() {
      await deleteAccount(browserStore);
      setHasAccount(false);
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error('useAuth() works only inside <AuthProvider>');
  }
  return value;
}
