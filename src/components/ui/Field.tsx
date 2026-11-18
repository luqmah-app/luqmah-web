import type { InputHTMLAttributes } from "react";

type Props = { label: string; id: string; error?: string } & InputHTMLAttributes<HTMLInputElement>;

export function Field({ label, id, error, className = "", ...input }: Props) {
  const errorId = `${id}-error`;
  // Focus shows as a 2px Ink border, so the global outline is dropped. In the error state the
  // border stays Haram, so the outline is kept to show focus.
  const state = error
    ? "border-2 border-haram-solid"
    : "border-[1.5px] border-field focus:border-2 focus:border-ink focus-visible:outline-none!";
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-bold">
        {label}
      </label>
      <input
        {...input}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`box-border h-[52px] rounded-input bg-white px-4 font-sans text-base text-ink ${state} ${className}`}
      />
      {error && (
        <p id={errorId} className="text-[13px] text-haram-text">
          {error}
        </p>
      )}
    </div>
  );
}
