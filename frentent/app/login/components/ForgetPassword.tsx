"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  Lock,
  Mail,
  MailCheck,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import {
  useForgotPassword,
  useResetPassword,
  useResendOtp,
  useAuth,
} from "@/src/hooks/useAuth";
import { useAppDispatch } from "@/src/lib/hooks";
import {
  beginForgotPassword,
  clearForgotPassword,
  setForgotPasswordStep,
} from "@/src/lib/authSlice";
import { toast } from "@/src/lib/toastSlice";

const OTP_LENGTH = 6;
const RESEND_COOLDOWN = 60;
const RESET_KEY = "pwdReset";
const RESET_TTL = 10 * 60 * 1000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const emptyOtp = () => Array<string>(OTP_LENGTH).fill("");

function saveResetSession(email: string) {
  try {
    window.sessionStorage.setItem(
      RESET_KEY,
      JSON.stringify({ email, at: Date.now() })
    );
  } catch {
    /* storage unavailable */
  }
}

function readResetSession(): string | null {
  try {
    const raw = window.sessionStorage.getItem(RESET_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { email?: string; at?: number };
    if (
      !parsed?.email ||
      typeof parsed.at !== "number" ||
      Date.now() - parsed.at > RESET_TTL
    ) {
      clearResetSession();
      return null;
    }
    return parsed.email;
  } catch {
    clearResetSession();
    return null;
  }
}

function clearResetSession() {
  try {
    window.sessionStorage.removeItem(RESET_KEY);
  } catch {
    /* storage unavailable */
  }
}

function OtpBoxes({
  value,
  onChange,
  error,
  disabled,
}: {
  value: string[];
  onChange: (next: string[]) => void;
  error: boolean;
  disabled: boolean;
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, OTP_LENGTH - index);
    if (!digits) {
      const next = [...value];
      next[index] = "";
      onChange(next);
      return;
    }
    const next = [...value];
    digits.split("").forEach((digit, offset) => {
      next[index + offset] = digit;
    });
    onChange(next);
    const target = Math.min(index + digits.length, OTP_LENGTH - 1);
    refs.current[target]?.focus();
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      refs.current[index - 1]?.focus();
    }
    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      event.preventDefault();
      refs.current[index + 1]?.focus();
    }
    if (event.key === "Backspace") {
      event.preventDefault();
      const next = [...value];
      if (next[index]) {
        next[index] = "";
      } else if (index > 0) {
        next[index - 1] = "";
        refs.current[index - 1]?.focus();
      }
      onChange(next);
    }
  };

  return (
    <div
      className="grid grid-cols-6 gap-2 sm:gap-2.5"
      aria-label="Reset code"
      role="group"
    >
      {value.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            refs.current[index] = element;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={OTP_LENGTH}
          value={digit}
          disabled={disabled}
          aria-label={`Digit ${index + 1}`}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          className={`h-12 w-full min-w-0 rounded-xl border bg-[#0A0A0A]/90 text-center text-lg font-semibold text-[#FFFBF4] outline-none transition-all duration-200 focus:border-[#4ADE80]/60 focus:ring-2 focus:ring-[#4ADE80]/20 disabled:opacity-60 ${
            error
              ? "border-[#F87171]/60"
              : digit
                ? "border-[#4ADE80]/45"
                : "border-white/10 hover:border-white/20"
          }`}
        />
      ))}
    </div>
  );
}

const stepIndex: Record<"email" | "verify" | "done", number> = {
  email: 1,
  verify: 2,
  done: 3,
};

export default function ForgetPassword() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const reduceMotion = useReducedMotion();
  const forgotMutation = useForgotPassword();
  const resetMutation = useResetPassword();
  const resendMutation = useResendOtp();
  const { forgotPasswordStep: step, forgotPasswordEmail } = useAuth();

  const [email, setEmail] = useState(forgotPasswordEmail ?? "");
  const [otp, setOtp] = useState<string[]>(emptyOtp);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [shake, setShake] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    const pending = readResetSession();
    if (pending) {
      dispatch(beginForgotPassword(pending));
      window.setTimeout(() => {
        setEmail(pending);
        setCooldown(RESEND_COOLDOWN);
      }, 0);
    } else if (step !== "email") {
      dispatch(clearForgotPassword());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  useEffect(() => {
    if (step !== "done") return;
    const timer = window.setTimeout(() => {
      router.push("/login?auth=login");
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [step, router]);

  const triggerShake = () => {
    setShake(true);
    window.setTimeout(() => setShake(false), 450);
  };

  const handleSendCode = (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    const normalized = email.trim().toLowerCase();

    if (!EMAIL_PATTERN.test(normalized)) {
      setFieldError("Enter a valid email address.");
      return;
    }
    setFieldError("");

    forgotMutation.mutate(
      { email: normalized },
      {
        onSuccess: (data) => {
          setEmail(normalized);
          saveResetSession(normalized);
          dispatch(beginForgotPassword(normalized));
          setCooldown(RESEND_COOLDOWN);
          setOtp(emptyOtp());
          setPassword("");
          setConfirm("");
          toast.success(data.message || "Reset code sent to your email");
        },
        onError: (err) => {
          if (err.code === "USER_NOT_FOUND") {
            setFieldError("No account found with this email.");
            return;
          }
          if (err.code === "EMAIL_DELIVERY_FAILED") {
            setError("We couldn't send the email. Please try again.");
            return;
          }
          setError(err.message || "Could not send the reset code.");
        },
      }
    );
  };

  const handleReset = (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    const code = otp.join("");

    if (code.length !== OTP_LENGTH) {
      setError("Enter the full 6-digit code.");
      triggerShake();
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    resetMutation.mutate(
      { otp: code, newPassword: password },
      {
        onSuccess: (data) => {
          clearResetSession();
          dispatch(setForgotPasswordStep("done"));
          toast.success(data.message || "Password updated successfully");
        },
        onError: (err) => {
          if (
            err.code === "INVALID_OR_EXPIRED_OTP" ||
            err.code === "INVALID_OTP_FORMAT"
          ) {
            setError("That code is invalid or expired. Try again or resend.");
            setOtp(emptyOtp());
            triggerShake();
            return;
          }
          if (
            err.code === "VERIFICATION_REQUIRED" ||
            err.code === "RESET_SESSION_EXPIRED" ||
            err.code === "INVALID_RESET_SESSION" ||
            err.status === 401
          ) {
            clearResetSession();
            dispatch(clearForgotPassword());
            setOtp(emptyOtp());
            setError("Your reset session expired. Request a new code.");
            return;
          }
          if (
            err.code === "INVALID_PASSWORD" ||
            err.code === "PASSWORD_REQUIRED"
          ) {
            setError(err.message || "Choose a stronger password.");
            return;
          }
          setError(err.message || "Could not reset your password.");
        },
      }
    );
  };

  const handleResend = () => {
    setError("");
    resendMutation.mutate(undefined, {
      onSuccess: (data) => {
        toast.success(data.message || "A new code is on the way");
        setCooldown(RESEND_COOLDOWN);
        setOtp(emptyOtp());
      },
      onError: (err) => {
        if (
          err.status === 401 ||
          err.code === "REGISTRATION_SESSION_EXPIRED"
        ) {
          clearResetSession();
          dispatch(clearForgotPassword());
          setError("Your reset session expired. Request a new code.");
          return;
        }
        toast.error(err.message || "Could not resend the code");
      },
    });
  };

  const handleBackToEmail = () => {
    clearResetSession();
    dispatch(clearForgotPassword());
    setOtp(emptyOtp());
    setPassword("");
    setConfirm("");
    setError("");
  };

  const isSending = forgotMutation.isPending;
  const isResetting = resetMutation.isPending;

  const inputBase =
    "w-full h-11 bg-[#0A0A0A]/80 border rounded-xl pl-10 pr-3 text-sm text-[#FFFBF4] placeholder:text-[#8A8578] outline-none transition-all duration-200 focus:border-[#4ADE80]/50 focus:ring-2 focus:ring-[#4ADE80]/15 focus:bg-[#0A0A0A]";

  return (
    <div>
      <div className="mb-5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em]">
        {(["email", "verify"] as const).map((s, i) => {
          const active = step === s;
          const complete = stepIndex[step] > stepIndex[s];
          return (
            <div key={s} className="flex items-center gap-2">
              {i > 0 && <span className="h-px w-6 bg-white/10" />}
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 transition-colors ${
                  active
                    ? "border-[#4ADE80]/40 bg-[#4ADE80]/10 text-[#4ADE80]"
                    : complete
                      ? "border-[#4ADE80]/20 bg-transparent text-[#4ADE80]/80"
                      : "border-white/10 text-[#8A8578]"
                }`}
              >
                {complete ? (
                  <Check className="size-3" />
                ) : (
                  <span className="text-[10px]">
                    {String(stepIndex[s]).padStart(2, "0")}
                  </span>
                )}
                {s === "email" ? "Email" : "Verify & reset"}
              </span>
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {step === "email" && (
          <motion.form
            key="email-form"
            onSubmit={handleSendCode}
            initial={reduceMotion ? undefined : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -18 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="space-y-4"
            noValidate
          >
            <div>
              <label
                htmlFor="reset-email"
                className="mb-1.5 block text-xs font-medium text-[#D8CFBC]"
              >
                Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8A8578]" />
                <input
                  id="reset-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (fieldError) setFieldError("");
                  }}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(fieldError)}
                  className={`${inputBase} ${
                    fieldError
                      ? "border-[#F87171]/70 focus:border-[#F87171]/70 focus:ring-[#F87171]/15"
                      : "border-white/10 hover:border-white/20"
                  }`}
                />
              </div>
              <AnimatePresence>
                {fieldError && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="mt-1.5 text-xs text-[#F87171]"
                    role="alert"
                  >
                    {fieldError}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#FBF7F4] text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:bg-[#FFFBF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/50 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSending ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <>
                  Send reset code
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>

            <p className="flex items-start gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2.5 text-xs leading-relaxed text-[#8A8578]">
              <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-[#4ADE80]" />
              For your security, the code expires in 5 minutes and can only be
              used once.
            </p>

            <div className="text-center text-sm text-[#D8CFBC]">
              Remembered it?{" "}
              <Link
                href="/login?auth=login"
                className="font-medium text-[#FFFBF4] transition-colors hover:text-[#4ADE80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40 rounded"
              >
                Back to sign in
              </Link>
            </div>
          </motion.form>
        )}

        {step === "verify" && (
          <motion.form
            key="verify-form"
            onSubmit={handleReset}
            initial={reduceMotion ? undefined : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -18 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="space-y-4"
            noValidate
          >
            <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-xs text-[#D8CFBC]">
              <MailCheck className="size-3.5 shrink-0 text-[#4ADE80]" />
              <span className="min-w-0 truncate">
                Code sent to{" "}
                <span className="font-medium text-[#FFFBF4]">{email}</span>
              </span>
            </div>

            <motion.div
              animate={shake ? { x: [0, -8, 8, -6, 6, -3, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <OtpBoxes
                value={otp}
                onChange={(next) => {
                  setOtp(next);
                  setError("");
                }}
                error={Boolean(error)}
                disabled={isResetting}
              />
            </motion.div>

            <div>
              <label
                htmlFor="new-password"
                className="mb-1.5 block text-xs font-medium text-[#D8CFBC]"
              >
                New password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8A8578]" />
                <input
                  id="new-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                  }}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  className={`${inputBase} pr-10 border-white/10 hover:border-white/20`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded text-[#8A8578] transition-colors hover:text-[#FFFBF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirm-password"
                className="mb-1.5 block text-xs font-medium text-[#D8CFBC]"
              >
                Confirm password
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8A8578]" />
                <input
                  id="confirm-password"
                  type={showPassword ? "text" : "password"}
                  value={confirm}
                  onChange={(event) => {
                    setConfirm(event.target.value);
                    setError("");
                  }}
                  placeholder="Repeat your new password"
                  autoComplete="new-password"
                  className={`${inputBase} border-white/10 hover:border-white/20`}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { label: "8+ characters", ok: password.length >= 8 },
                {
                  label: "Passwords match",
                  ok: password.length > 0 && password === confirm,
                },
              ].map((rule) => (
                <span
                  key={rule.label}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                    rule.ok
                      ? "border-[#4ADE80]/30 bg-[#4ADE80]/10 text-[#4ADE80]"
                      : "border-white/10 bg-white/[0.02] text-[#8A8578]"
                  }`}
                >
                  <Check className="size-3" />
                  {rule.label}
                </span>
              ))}
            </div>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="rounded-lg border border-[#F87171]/20 bg-[#F87171]/10 px-3 py-2 text-xs text-[#F87171]"
                  role="alert"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={isResetting || otp.join("").length !== OTP_LENGTH}
              className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#FBF7F4] text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:bg-[#FFFBF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isResetting ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <>
                  Update password
                  <ShieldCheck className="size-4 transition-transform group-hover:scale-110" />
                </>
              )}
            </button>

            <div className="flex items-center justify-between text-xs text-[#D8CFBC]">
              <button
                type="button"
                onClick={handleBackToEmail}
                className="inline-flex items-center gap-1.5 rounded transition-colors hover:text-[#FFFBF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40"
              >
                <ArrowLeft className="size-3.5" />
                Change email
              </button>

              {cooldown > 0 ? (
                <span className="tabular-nums text-[#8A8578]">
                  Resend in {Math.floor(cooldown / 60)}:
                  {String(cooldown % 60).padStart(2, "0")}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={resendMutation.isPending}
                  className="inline-flex items-center gap-1.5 rounded text-[#FFFBF4] transition-colors hover:text-[#4ADE80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40 disabled:opacity-60"
                >
                  {resendMutation.isPending ? (
                    <LoaderCircle className="size-3.5 animate-spin" />
                  ) : (
                    <RotateCcw className="size-3.5" />
                  )}
                  Resend code
                </button>
              )}
            </div>
          </motion.form>
        )}

        {step === "done" && (
          <motion.div
            key="done"
            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="space-y-5"
          >
            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={reduceMotion ? undefined : { scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.4, duration: 0.6 }}
                className="mb-4 flex size-14 items-center justify-center rounded-2xl border border-[#4ADE80]/30 bg-[#4ADE80]/10"
              >
                <CheckCircle2 className="size-6 text-[#4ADE80]" />
              </motion.div>
              <p className="text-sm text-[#D8CFBC]">
                You can now sign in with your new password.
              </p>
            </div>

            <Link
              href="/login?auth=login"
              className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#FBF7F4] text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:bg-[#FFFBF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/50"
            >
              Continue to sign in
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
