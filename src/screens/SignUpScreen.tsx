import { useState, type FormEvent } from 'react';
import { useAuth } from '../AuthContext';
import PasswordField from '../components/PasswordField';
import TextField from '../components/TextField';
import { checkEmail, checkPassword, MIN_LENGTH } from '../logic/rules';
import { problemText } from '../problem';

interface SignUpScreenProps {
  onGoLogIn: () => void;
}

export default function SignUpScreen({ onGoLogIn }: SignUpScreenProps) {
  const { signUp, hasAccount } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [problem, setProblem] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setProblem('');
    try {
      const found = {
        email: checkEmail(email),
        password: checkPassword(password, email),
      };
      setErrors(found);
      if (found.email || found.password) {
        return;
      }
      setBusy(true);
      await signUp(email, password);
    } catch (err) {
      setProblem(problemText(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-4 p-5">
      <p className="text-[16px] leading-[23px] text-[#4a4760]">
        Make an account on this device. Hello Again keeps your email address and a hash of your
        password, never the password itself.
      </p>

      {hasAccount ? (
        <div className="rounded-[12px] bg-[#fff4d6] p-3 text-[15px] leading-[21px] text-[#5c4400]">
          This device already has an account. A new one takes its place.
        </div>
      ) : null}

      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <TextField
          label="Email address"
          value={email}
          onChangeText={setEmail}
          error={errors.email}
          type="email"
          inputMode="email"
          autoCapitalize="none"
          autoComplete="email"
        />
        <PasswordField
          label="Password"
          value={password}
          onChangeText={setPassword}
          error={errors.password}
          autoComplete="new-password"
        />

        <p className="text-[14px] leading-[20px] text-[#5d5a73]">
          At least {MIN_LENGTH} characters. A short sentence that you can remember works well.
        </p>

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
              aria-label="Creating account"
              className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"
            />
          ) : (
            'Create account'
          )}
        </button>
      </form>

      <button
        type="button"
        onClick={onGoLogIn}
        className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[12px] border border-[#4b3fb0] bg-white px-4 text-[16px] font-bold text-[#4b3fb0] transition-opacity hover:bg-[#f8f7fc] active:opacity-70"
      >
        I have an account: log in
      </button>
    </div>
  );
}
