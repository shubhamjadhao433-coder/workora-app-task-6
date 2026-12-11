import { useId, type InputHTMLAttributes } from 'react';

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  error?: string;
}

export default function TextField({
  label,
  value,
  onChangeText,
  error = '',
  className = '',
  ...inputProps
}: TextFieldProps) {
  const inputId = useId();
  const errorId = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-[15px] font-semibold text-[#24223a]">
        {label}
      </label>
      <input
        id={inputId}
        value={value}
        onChange={(e) => onChangeText(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`min-h-[50px] w-full rounded-[12px] bg-white px-[14px] text-[16px] text-[#1c1a2e] outline-none transition-colors focus:ring-2 focus:ring-[#4b3fb0]/30 ${
          error ? 'border-2 border-[#b3261e]' : 'border border-[#c9c6dc] focus:border-[#4b3fb0]'
        } ${className}`}
        {...inputProps}
      />
      {error ? (
        <p id={errorId} role="status" aria-live="polite" className="text-[14px] text-[#b3261e]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
