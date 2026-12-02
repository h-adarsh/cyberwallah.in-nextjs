"use client";

import { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const validateEmailField = (el: HTMLInputElement) => {
    if (!el.validity.valid) {
      el.setAttribute("aria-invalid", "true");
      setEmailError("Enter an email address in the format student@cyberwallah.in.");
      return false;
    }
    el.setAttribute("aria-invalid", "false");
    setEmailError("");
    return true;
  };

  const validatePasswordField = (el: HTMLInputElement) => {
    if (!el.validity.valid) {
      el.setAttribute("aria-invalid", "true");
      setPasswordError("Enter a password with at least 8 characters.");
      return false;
    }
    el.setAttribute("aria-invalid", "false");
    setPasswordError("");
    return true;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);

    const emailEl = emailRef.current;
    const passwordEl = passwordRef.current;
    if (!emailEl || !passwordEl) return;

    const emailOk = validateEmailField(emailEl);
    const passwordOk = validatePasswordField(passwordEl);

    if (!emailOk) {
      emailEl.focus();
      return;
    }
    if (!passwordOk) {
      passwordEl.focus();
      return;
    }

    const email = emailEl.value.trim();
    setStatusMessage(
      `Sign-in preview validated for ${email}. Live student accounts, bookmarks, and exam progress tracking launch in Phase 2.`,
    );
  };

  return (
    <div className="ray-card p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-3.5">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#111214] ring-1 ring-[#2f3031]">
          <Lock className="h-5 w-5 text-[#ff3d8b]" aria-hidden="true" />
        </span>
        <div>
          <h1 id="login-form-heading" className="text-xl font-medium tracking-tight text-white sm:text-2xl">
            Sign in to Cyberwallah
          </h1>
          <p className="text-[13px] text-[#9c9c9d]">
            Access bookmarks &amp; study tracks (Phase 2 preview)
          </p>
        </div>
      </div>

      {/* Phase 0 transparency banner */}
      <div className="mb-6 rounded-xl border border-[#242527] bg-[#111214] p-3.5 text-xs leading-relaxed text-[#9c9c9d]">
        <p className="flex items-center gap-1.5 font-medium text-white">
          <ShieldCheck className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
          Phase 0 Preview Notice
        </p>
        <p className="mt-1">
          The A–Z Dictionary is 100% open without login right now. Full account registration, saved flashcards, and progress syncing arrive in Phase 2.
        </p>
      </div>

      <form
        action="/login"
        method="POST"
        noValidate
        aria-labelledby="login-form-heading"
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div>
          <label htmlFor="login-email" className="block text-[13px] font-medium text-white">
            Email address <span aria-hidden="true" className="text-[#ff3d8b]">*</span>
          </label>
          <span
            id="login-email-hint"
            className="mt-0.5 block text-xs text-[#6a6b6c]"
          >
            Format: you@example.com
          </span>
          <input
            ref={emailRef}
            id="login-email"
            name="email"
            type="email"
            required
            autoComplete="username"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-invalid="false"
            aria-describedby={
              emailError ? "login-email-hint login-email-error" : "login-email-hint"
            }
            onBlur={(e) => {
              if (e.currentTarget.value.length > 0) {
                validateEmailField(e.currentTarget);
              }
            }}
            onInput={(e) => {
              if (emailError && e.currentTarget.validity.valid) {
                validateEmailField(e.currentTarget);
              }
            }}
            className="cw-input mt-1.5 w-full px-3.5 py-2.5"
          />
          {emailError && (
            <div
              id="login-email-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#ff6363]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Error: {emailError}</span>
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="login-password" className="block text-[13px] font-medium text-white">
              Password <span aria-hidden="true" className="text-[#ff3d8b]">*</span>
            </label>
            <button
              type="button"
              aria-pressed={showPassword}
              aria-controls="login-password"
              onClick={() => setShowPassword((prev) => !prev)}
              className="inline-flex min-h-[30px] items-center gap-1.5 rounded-md px-2 text-xs font-medium text-[#9c9c9d] hover:bg-[#1b1c1e] hover:text-white"
            >
              {showPassword ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hide password</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Show password</span>
                </>
              )}
            </button>
          </div>
          <span
            id="login-password-hint"
            className="mt-0.5 block text-xs text-[#6a6b6c]"
          >
            Minimum 8 characters. Password pasting is allowed.
          </span>
          <input
            ref={passwordRef}
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            minLength={8}
            autoComplete="current-password"
            enterKeyHint="done"
            aria-invalid="false"
            aria-describedby={
              passwordError
                ? "login-password-hint login-password-error"
                : "login-password-hint"
            }
            onBlur={(e) => {
              if (e.currentTarget.value.length > 0) {
                validatePasswordField(e.currentTarget);
              }
            }}
            onInput={(e) => {
              if (passwordError && e.currentTarget.validity.valid) {
                validatePasswordField(e.currentTarget);
              }
            }}
            className="cw-input mt-1.5 w-full px-3.5 py-2.5"
          />
          {passwordError && (
            <div
              id="login-password-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#ff6363]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Error: {passwordError}</span>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="ray-btn-mist inline-flex min-h-[44px] w-full items-center justify-center px-5 py-2.5 text-[14px]"
        >
          Sign In
        </button>

        <div aria-live="polite" role="status" className="min-h-[24px]">
          {statusMessage && (
            <div className="flex items-start gap-2 rounded-xl border border-[#59d499]/40 bg-[#111214] p-3.5 text-xs leading-relaxed text-[#e6e6e6]">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#59d499]"
                aria-hidden="true"
              />
              <span>{statusMessage}</span>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
