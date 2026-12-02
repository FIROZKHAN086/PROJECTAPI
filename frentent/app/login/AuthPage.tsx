"use client";

import { Suspense, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppSelector } from "@/src/lib/hooks";
import { useAuth } from "@/src/hooks/useAuth";
import { ParticleField, FloatingOrbs } from "@/src/Components/animations/ParticleField";
import BrandPanel from "./components/BrandPanel";
import AuthForm from "./components/AuthForm";
import ForgetPassword from "./components/ForgetPassword";
import MobileFeatures from "./components/MobileFeatures";
import { Shield, Sparkles } from "@/src/Components/DynamicIcons";

const isSafePath = (value?: string | null) =>
  !!value && value.startsWith("/") && !value.startsWith("//");

function AuthPageContent() {
  const searchParams = useSearchParams();
  const initialAuth = searchParams.get("auth") ?? undefined;
  const nextPath = searchParams.get("next");
  const isSignUp = initialAuth === "signup";
  const isForgotPassword = initialAuth === "forgetpassword";
  const redirectTarget = isSafePath(nextPath) ? (nextPath as string) : "/dashboard";
  const router = useRouter();
  const { user, isLoading: authLoading } = useAppSelector((s) => s.auth);
  const { otpRequired, pendingEmail, forgotPasswordStep, forgotPasswordEmail } =
    useAuth();

  useEffect(() => {
    if (!authLoading && user?.userVerified) {
      router.replace(redirectTarget);
    }
  }, [user, authLoading, router, redirectTarget]);

  return (
    <div
      suppressHydrationWarning
      className="relative min-h-[100dvh] overflow-hidden bg-[#0A0A0A] text-[#FFFBF4]"
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_10%_10%,rgba(74,222,128,0.12),transparent_55%),radial-gradient(900px_600px_at_90%_20%,rgba(59,130,246,0.12),transparent_55%),radial-gradient(800px_500px_at_50%_100%,rgba(74,222,128,0.08),transparent_60%)]" />
        <motion.div
          className="absolute -top-32 -left-24 h-130 w-130 rounded-full bg-[#4ADE80]/10 blur-3xl"
          animate={{ x: [0, 40, -20, 0], y: [0, 30, 10, 0], scale: [1, 1.12, 0.98, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 -right-32 h-[460px] w-[460px] rounded-full bg-[#3B82F6]/10 blur-3xl"
          animate={{ x: [0, -30, 20, 0], y: [0, -40, 20, 0], scale: [1, 1.08, 1.02, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute -bottom-24 left-1/3 h-[420px] w-[420px] rounded-full bg-[#4ADE80]/8 blur-3xl"
          animate={{ x: [0, 20, -30, 0], y: [0, -20, 10, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(255,251,244,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,251,244,0.12)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_78%)]" />
      <ParticleField count={45} color="#4ADE80" className="opacity-25" />
      <FloatingOrbs count={6} />

      <motion.div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4ADE80]/40 to-transparent"
        animate={{ opacity: [0.2, 0.7, 0.2] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent"
        animate={{ opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />

      <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[1320px] items-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <BrandPanel isSignUp={isSignUp} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
            className="relative mx-auto w-full max-w-[460px] lg:mx-0 lg:justify-self-end"
          >
            <motion.div
              className="absolute -inset-[1px] rounded-[28px] bg-gradient-to-br from-[#4ADE80]/30 via-white/10 to-[#3B82F6]/25 opacity-80 blur-xl"
              animate={{ opacity: [0.35, 0.6, 0.35], scale: [0.99, 1.01, 0.99] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -inset-px rounded-[28px] bg-[conic-gradient(from_180deg_at_50%_50%,rgba(74,222,128,0.22),rgba(255,251,244,0.08),rgba(59,130,246,0.22),rgba(74,222,128,0.22))]"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              style={{ opacity: 0.18 }}
            />

            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#141414]/85 p-6 shadow-[0_30px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-8 lg:p-10">
              <motion.div
                className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-[#4ADE80]/10 blur-3xl"
                animate={{ opacity: [0.25, 0.45, 0.25] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFFBF4]/30 to-transparent"
                animate={{ x: ["-30%", "30%", "-30%"] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="mb-6 flex items-center justify-between lg:hidden">
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2"
                >
                  <span className="inline-flex size-8 items-center justify-center rounded-lg border border-[#4ADE80]/30 bg-[#4ADE80]/10">
                    <Sparkles className="size-4 text-[#4ADE80]" />
                  </span>
                  <span className="font-space-grotesk text-lg font-semibold tracking-tight text-[#FFFBF4]">
                    ProjectAPI
                  </span>
                </motion.div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#D8CFBC]">
                  <Shield className="size-3 text-[#4ADE80]" />
                  Secure
                </span>
              </div>

              <div className="mb-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={
                      isForgotPassword
                        ? `forgot-${forgotPasswordStep}`
                        : otpRequired
                          ? "otp"
                          : isSignUp
                            ? "signup"
                            : "login"
                    }
                    initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0A0A0A]/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#D8CFBC]">
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#4ADE80] opacity-70" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-[#4ADE80]" />
                      </span>
                      {isForgotPassword
                        ? "Account recovery"
                        : otpRequired
                          ? "Verification"
                          : isSignUp
                            ? "Get started"
                            : "Welcome back"}
                    </div>
                    <h1 className="font-space-grotesk text-2xl font-semibold leading-tight text-[#FFFBF4] sm:text-[30px]">
                      {isForgotPassword
                        ? forgotPasswordStep === "email"
                          ? "Reset your password"
                          : forgotPasswordStep === "verify"
                            ? "Check your inbox"
                            : "Password updated"
                        : otpRequired
                          ? "Check your inbox"
                          : isSignUp
                            ? "Create your ProjectAPI account"
                            : "Sign in to your workspace"}
                    </h1>
                    <p className="mt-2 text-sm leading-relaxed text-[#D8CFBC]">
                      {isForgotPassword
                        ? forgotPasswordStep === "email"
                          ? "Enter the email linked to your account and we'll send a one-time reset code."
                          : forgotPasswordStep === "verify"
                            ? `Enter the 6-digit code and choose a new password for ${forgotPasswordEmail ?? "your account"}.`
                            : "Your password has been changed. Continue to sign in with your new credentials."
                        : otpRequired
                          ? `Enter the 6-digit code sent to ${pendingEmail ?? "your email"} to continue.`
                          : isSignUp
                            ? "Set up your account and start building with a secure, fast API platform."
                            : "Manage projects, test endpoints, and ship faster with your dashboard."}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {isForgotPassword ? (
                <ForgetPassword />
              ) : (
                <AuthForm isSignUp={isSignUp} redirectTarget={redirectTarget} />
              )}
            </div>

            {!isForgotPassword && <MobileFeatures />}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100dvh] items-center justify-center bg-[#0A0A0A]">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#4ADE80]/30 border-t-[#4ADE80]" />
        </div>
      }
    >
      <AuthPageContent />
    </Suspense>
  );
}
