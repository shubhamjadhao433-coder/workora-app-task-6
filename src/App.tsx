import { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './AuthContext';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import WelcomeScreen from './screens/WelcomeScreen';

type AuthRoute = 'LogIn' | 'SignUp';

function Screens() {
  const { user, ready } = useAuth();
  const [route, setRoute] = useState<AuthRoute>('LogIn');

  useEffect(() => {
    if (!user) {
      setRoute('LogIn');
    }
  }, [user]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f3f2f9]">
        <div
          role="status"
          aria-label="Loading account"
          className="h-9 w-9 animate-spin rounded-full border-4 border-[#4b3fb0] border-t-transparent"
        />
      </div>
    );
  }

  const title = user ? 'Hello Again' : route === 'LogIn' ? 'Log in' : 'Sign up';

  return (
    <div className="min-h-screen bg-[#f3f2f9]">
      <div className="mx-auto flex min-h-screen w-full max-w-[440px] flex-col bg-[#f3f2f9] shadow-sm">
        <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-[#e5e3f1] bg-white px-4 text-[#24223a]">
          {!user && route === 'SignUp' ? (
            <button
              type="button"
              onClick={() => setRoute('LogIn')}
              aria-label="Back to Log in"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#24223a] hover:bg-[#f3f2f9]"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
            </button>
          ) : null}
          <span className="text-[18px] font-bold tracking-tight text-[#24223a]">{title}</span>
        </header>

        <main className="flex-1">
          {user ? (
            <WelcomeScreen />
          ) : route === 'LogIn' ? (
            <LoginScreen onGoSignUp={() => setRoute('SignUp')} />
          ) : (
            <SignUpScreen onGoLogIn={() => setRoute('LogIn')} />
          )}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Screens />
    </AuthProvider>
  );
}
