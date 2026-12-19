"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Headphones,
  Lock,
  Mail,
  Music2,
  User,
} from "lucide-react";
import toast from "react-hot-toast";
import { fieldErrors } from "@/app/validations/field-errors";
import { signupSchema } from "@/app/validations/signup";
import { GoogleIcon } from "./google-icon";
import { TextField } from "./text-field";

type AccountType = "listener" | "artist";

export function SignupForm() {
  const [accountType, setAccountType] = useState<AccountType>("listener");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function clearError(name: string) {
    setErrors((current) => {
      if (!current[name]) {
        return current;
      }
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function selectAccountType(nextType: AccountType) {
    setAccountType(nextType);
    clearError("artistName");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = signupSchema.safeParse({
      accountType,
      email: String(formData.get("email") ?? ""),
      fullName: String(formData.get("fullName") ?? ""),
      artistName: String(formData.get("artistName") ?? ""),
      password: String(formData.get("password") ?? ""),
      confirmPassword: String(formData.get("confirmPassword") ?? ""),
      acceptedTerms: formData.get("acceptedTerms") === "on",
    });

    if (!result.success) {
      const nextErrors = fieldErrors(result.error);
      setErrors(nextErrors);
      const firstError = Object.values(nextErrors)[0];
      if (firstError) {
        toast.error(firstError);
      }
      return;
    }

    setErrors({});
    toast.success("Signup details look good");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col">
      <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9a948a] uppercase">
        Create your account
      </p>
      <h1 className="mt-3 text-[2.35rem] leading-none font-bold tracking-tight">
        Join Melody
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-6 text-[#8a847c]">
        Discover new music, support emerging artists, and be part of a growing
        community.
      </p>

      <div className="mt-6 grid grid-cols-2 rounded-full border border-[#e6e0d4] bg-white p-1">
        <button
          type="button"
          onClick={() => selectAccountType("listener")}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-full text-sm font-medium transition ${
            accountType === "listener"
              ? "bg-[#f6e3a4] text-[#1c1c1c]"
              : "text-[#6f6a62] hover:text-[#1c1c1c]"
          }`}
        >
          <Headphones className="size-4" />
          Listener
        </button>
        <button
          type="button"
          onClick={() => selectAccountType("artist")}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-full text-sm font-medium transition ${
            accountType === "artist"
              ? "bg-[#f6e3a4] text-[#1c1c1c]"
              : "text-[#6f6a62] hover:text-[#1c1c1c]"
          }`}
        >
          <Music2 className="size-4" />
          Artist
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <TextField
          name="email"
          type="email"
          placeholder="Email address"
          icon={Mail}
          autoComplete="email"
          error={errors.email}
          onChange={() => clearError("email")}
        />
        <TextField
          name="fullName"
          placeholder="Full name"
          icon={User}
          autoComplete="name"
          error={errors.fullName}
          onChange={() => clearError("fullName")}
        />
        {accountType === "artist" ? (
          <TextField
            name="artistName"
            placeholder="Artist name"
            icon={Music2}
            autoComplete="organization"
            error={errors.artistName}
            onChange={() => clearError("artistName")}
          />
        ) : null}
        <TextField
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          icon={Lock}
          autoComplete="new-password"
          error={errors.password}
          onChange={() => {
            clearError("password");
            clearError("confirmPassword");
          }}
          right={
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((current) => !current)}
              className="rounded-full p-1 text-[#b0aa9f] hover:text-[#6f6a62]"
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          }
        />
        <TextField
          name="confirmPassword"
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Retype password"
          icon={Lock}
          autoComplete="new-password"
          error={errors.confirmPassword}
          onChange={() => clearError("confirmPassword")}
          right={
            <button
              type="button"
              aria-label={
                showConfirmPassword ? "Hide retyped password" : "Show retyped password"
              }
              onClick={() => setShowConfirmPassword((current) => !current)}
              className="rounded-full p-1 text-[#b0aa9f] hover:text-[#6f6a62]"
            >
              {showConfirmPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          }
        />
      </div>

      <label className="mt-4 flex items-start gap-2.5 text-sm text-[#6f6a62]">
        <input
          name="acceptedTerms"
          type="checkbox"
          onChange={() => clearError("acceptedTerms")}
          className="mt-0.5 size-4 shrink-0 rounded border-[#d9d2c6] accent-[#f5b400]"
        />
        <span>
          I agree to the{" "}
          <a href="#" className="font-medium text-[#e8892f] hover:text-[#d4761d]">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="font-medium text-[#e8892f] hover:text-[#d4761d]">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      {errors.acceptedTerms ? (
        <p className="mt-1.5 px-7 text-xs text-[#e15b4c]">{errors.acceptedTerms}</p>
      ) : null}

      <button
        type="submit"
        className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#f5b400] text-sm font-semibold text-[#1c1c1c] transition hover:bg-[#e5a600]"
      >
        Create Account
        <ArrowRight className="size-4" />
      </button>

      <div className="my-4 flex items-center gap-4 text-xs text-[#b0aa9f]">
        <span className="h-px flex-1 bg-[#e6e0d4]" />
        or
        <span className="h-px flex-1 bg-[#e6e0d4]" />
      </div>

      <button
        type="button"
        onClick={() => toast("Google sign-in isn't connected yet")}
        className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-[#e6e0d4] bg-white text-sm font-medium text-[#1c1c1c] shadow-sm transition hover:bg-[#fffdf8]"
      >
        <GoogleIcon />
        Continue with Google
      </button>

      <p className="mt-8 text-sm text-[#8a847c]">
        Already have an account?{" "}
        <Link
          href="/login"
          className="inline-flex items-center gap-1 font-semibold text-[#e8892f] hover:text-[#d4761d]"
        >
          Log in
          <ArrowRight className="size-4" />
        </Link>
      </p>
    </form>
  );
}
