import { useState, type FormEvent } from 'react';
import { useAuth } from '../AuthContext';
import PasswordField from '../components/PasswordField';
import TextField from '../components/TextField';
import { problemText } from '../problem';

interface LoginScreenProps {
  onGoSignUp: () => void;
}

export default function LoginScreen({ onGoSignUp }: LoginScreenProps) {
  const { logIn, hasAccount } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [problem, setProblem] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setProblem('');
    if (!email.trim() || !password) {
      setProblem('Enter your email address and your password.');
      return;
    }
    setBusy(true);
    try {
      const message = await logIn(email, password);
      if (message) {
        setProblem(message);
      }
    } catch (err) {
      setProblem(problemText(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-4 p-5">
      <h1 className="text-[26px] font-extrabold tracking-tight text-[#24223a]">Welcome back</h1>
      <p className="text-[16px] leading-[23px] text-[#4a4760]">
        Log in with the email address and the password you chose.
      </p>

      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <TextField
          label="Email address"
          value={email}
          onChangeText={setEmail}
          type="email"
          inputMode="email"
          autoCapitalize="none"
          autoComplete="email"
        />
        <PasswordField
          label="Password"
          value={password}
          onChangeText={setPassword}
          autoComplete="current-password"
        />

        {problem ? (
          <div
            role="alert"
            aria-live="polite"
            className="rounded-[12px] bg-[#fbe9e7] p-3 text-[15px] leading-[21px] text-[#8c1d18]"
          >
            {problem}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={busy}
          className="flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-[14px] bg-[#4b3fb0] px-[18px] text-[17px] font-bold text-white transition-opacity hover:opacity-95 active:opacity-70 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? (
            <span
              aria-label="Logging in"
              className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"
            />
          ) : (
            'Log in'
          )}
        </button>
      </form>

      <section className="flex flex-col gap-2.5 rounded-[16px] bg-white p-4">
        <h2 className="text-[17px] font-bold text-[#24223a]">
          {hasAccount ? 'Someone new?' : 'New here?'}
        </h2>
        <p className="text-[15px] leading-[22px] text-[#4a4760]">
          {hasAccount
            ? 'This browser keeps one account. Signing up again puts a new one in its place.'
            : 'There is no account stored here yet. It takes a few seconds to make one.'}
        </p>
        <button
          type="button"
          onClick={onGoSignUp}
          className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[12px] border border-[#4b3fb0] bg-white px-4 text-[16px] font-bold text-[#4b3fb0] transition-opacity hover:bg-[#f8f7fc] active:opacity-70"
        >
          Sign up
        </button>
      </section>
    </div>
  );
}
