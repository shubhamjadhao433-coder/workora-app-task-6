import { useId, useState } from 'react';

interface PasswordFieldProps {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  error?: string;
  autoComplete?: string;
}

export default function PasswordField({
  label,
  value,
  onChangeText,
  error = '',
  autoComplete,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const inputId = useId();
  const errorId = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-[15px] font-semibold text-[#24223a]">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChangeText(e.target.value)}
          autoComplete={autoComplete}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`min-h-[50px] flex-1 rounded-[12px] bg-white px-[14px] text-[16px] text-[#1c1a2e] outline-none transition-colors focus:ring-2 focus:ring-[#4b3fb0]/30 ${
            error ? 'border-2 border-[#b3261e]' : 'border border-[#c9c6dc] focus:border-[#4b3fb0]'
          }`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="min-h-[50px] min-w-[64px] cursor-pointer rounded-[12px] bg-[#ecebf6] px-3 text-[15px] font-bold text-[#4b3fb0] transition-opacity hover:opacity-90 active:opacity-70"
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
      {error ? (
        <p id={errorId} role="status" aria-live="polite" className="text-[14px] text-[#b3261e]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
