"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { LockKeyhole, Mail, UserRound } from "lucide-react";
import { useAuth } from "@/lib/supabase/provider";
import { useI18n } from "@/lib/i18n/provider";

type AuthFormProps = {
  mode: "login" | "signup";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const { supabase } = useAuth();
  const { t } = useI18n();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const isSignup = mode === "signup";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    setPending(true);
    setMessage(null);

    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: String(formData.get("name") ?? "").trim() },
            emailRedirectTo: `${window.location.origin}/login`,
          },
        });

        if (error) throw error;
        if (!data.session) {
          setMessage({ type: "success", text: t("auth.confirmEmail") });
          return;
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }

      router.push("/");
      router.refresh();
    } catch (error) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : t("auth.unexpectedError"),
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="card mx-auto mt-8 max-w-md p-6 sm:p-8">
      <h1 className="text-3xl font-extrabold text-ink">
        {isSignup ? t("auth.signupTitle") : t("auth.loginTitle")}
      </h1>
      <p className="mt-2 text-mist">
        {isSignup ? t("auth.signupSubtitle") : t("auth.loginSubtitle")}
      </p>

      {!supabase ? (
        <div className="mt-6 rounded-2xl border border-[#F0D88B] bg-[#FFF9E8] p-4 text-sm leading-relaxed text-[#795A16]" role="alert">
          <p className="font-extrabold">{t("auth.setupTitle")}</p>
          <p className="mt-1">{t("auth.setupBody")}</p>
          <code className="mt-3 block break-all rounded-xl bg-white/80 p-3 text-xs">
            NEXT_PUBLIC_SUPABASE_URL=...
            <br />
            NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
          </code>
          <p className="mt-2">{t("auth.setupRestart")}</p>
        </div>
      ) : (
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          {isSignup && (
            <label className="grid gap-2 text-sm font-bold text-ink">
              {t("auth.name")}
              <span className="auth-input-wrap flex items-center gap-3 rounded-2xl border-2 border-[#DCECE1] bg-white px-4">
                <UserRound size={18} className="shrink-0 text-mist" aria-hidden />
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={80}
                  className="auth-input min-w-0 flex-1 bg-transparent py-3 outline-none"
                  placeholder={t("auth.namePlaceholder")}
                />
              </span>
            </label>
          )}

          <label className="grid gap-2 text-sm font-bold text-ink">
            {t("auth.email")}
            <span className="auth-input-wrap flex items-center gap-3 rounded-2xl border-2 border-[#DCECE1] bg-white px-4">
              <Mail size={18} className="shrink-0 text-mist" aria-hidden />
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                className="auth-input min-w-0 flex-1 bg-transparent py-3 outline-none"
                placeholder="name@example.com"
              />
            </span>
          </label>

          <label className="grid gap-2 text-sm font-bold text-ink">
            {t("auth.password")}
            <span className="auth-input-wrap flex items-center gap-3 rounded-2xl border-2 border-[#DCECE1] bg-white px-4">
              <LockKeyhole size={18} className="shrink-0 text-mist" aria-hidden />
              <input
                name="password"
                type="password"
                autoComplete={isSignup ? "new-password" : "current-password"}
                required
                minLength={6}
                className="auth-input min-w-0 flex-1 bg-transparent py-3 outline-none"
                placeholder={t("auth.passwordPlaceholder")}
              />
            </span>
            {isSignup && <span className="font-normal text-mist">{t("auth.passwordHint")}</span>}
          </label>

          {message && (
            <p
              className={`rounded-2xl p-3 text-sm leading-relaxed ${
                message.type === "success"
                  ? "bg-[#E7F9EC] text-[#247A41]"
                  : "bg-[#FFF0EE] text-[#A4433A]"
              }`}
              role={message.type === "error" ? "alert" : "status"}
            >
              {message.text}
            </p>
          )}

          <button type="submit" className="btn-primary mt-1 w-full" disabled={pending}>
            {pending ? t("auth.working") : isSignup ? t("auth.signupButton") : t("auth.loginButton")}
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-mist">
        {isSignup ? t("auth.haveAccount") : t("auth.needAccount")}{" "}
        <Link
          href={isSignup ? "/login" : "/signup"}
          className="font-extrabold text-[#247A41] underline decoration-[#9BD7AC] underline-offset-4"
        >
          {isSignup ? t("nav.login") : t("auth.signupButton")}
        </Link>
      </p>
    </section>
  );
}
