"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Construction } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";

// Placeholder routes so every nav link resolves. Each is replaced by a real page in its phase.
const PHASE: Record<string, number> = {
  login: 2, signup: 2, profile: 2, settings: 2,
  formulas: 3, daily: 5, leaderboard: 6, friends: 7, battle: 8,
};

export default function Soon() {
  const { t } = useI18n();
  const { section } = useParams<{ section: string }>();
  return (
    <div className="card mx-auto mt-10 max-w-lg text-center">
      <Construction className="mx-auto text-violet-neon" size={40} aria-hidden />
      <h1 className="mt-3 text-2xl font-bold text-white">{t("soon.title")}</h1>
      <p className="mt-2 text-mist/80">{t("soon.body", { phase: PHASE[section] ?? "?" })}</p>
      <Link href="/" className="btn-primary mt-5">{t("soon.back")}</Link>
    </div>
  );
}
