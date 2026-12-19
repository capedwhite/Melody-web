import type { LucideIcon } from "lucide-react";

type TextFieldProps = {
  name: string;
  placeholder: string;
  type?: string;
  icon: LucideIcon;
  error?: string;
  autoComplete?: string;
  right?: React.ReactNode;
  onChange?: () => void;
};

export function TextField({
  name,
  placeholder,
  type = "text",
  icon: Icon,
  error,
  autoComplete,
  right,
  onChange,
}: TextFieldProps) {
  return (
    <div>
      <div className="relative">
        <Icon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#b0aa9f]" />
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-label={placeholder}
          aria-invalid={Boolean(error)}
          onChange={onChange}
          className={`h-12 w-full rounded-full border bg-white pr-12 pl-11 text-sm text-[#1c1c1c] outline-none transition placeholder:text-[#b0aa9f] focus:border-[#f5b400] ${
            error ? "border-[#e15b4c]" : "border-[#e6e0d4]"
          }`}
        />
        {right ? (
          <div className="absolute top-1/2 right-3 -translate-y-1/2">{right}</div>
        ) : null}
      </div>
      {error ? <p className="mt-1.5 px-4 text-xs text-[#e15b4c]">{error}</p> : null}
    </div>
  );
}
