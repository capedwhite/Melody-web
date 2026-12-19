"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { fieldErrors } from "@/app/validations/field-errors";
import { loginSchema } from "@/app/validations/login";
import { GoogleIcon } from "./google-icon";
import { TextField } from "./text-field";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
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

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = loginSchema.safeParse({
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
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
    toast.success("Login details look good");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col">
      <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9a948a] uppercase">
        Welcome back
      </p>
      <h1 className="mt-3 text-[2.35rem] leading-none font-bold tracking-tight">
        Log in
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-6 text-[#8a847c]">
        Pick up where you left off, find new music, and get back to the artists
        you follow.
      </p>

      <div className="mt-6 flex flex-col gap-3">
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
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          icon={Lock}
          autoComplete="current-password"
          error={errors.password}
          onChange={() => clearError("password")}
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
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#f5b400] text-sm font-semibold text-[#1c1c1c] transition hover:bg-[#e5a600]"
      >
        Log in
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
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="inline-flex items-center gap-1 font-semibold text-[#e8892f] hover:text-[#d4761d]"
        >
          Sign up
          <ArrowRight className="size-4" />
        </Link>
      </p>
    </form>
  );
}
