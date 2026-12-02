"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Heart, Sparkles, Trophy, Users, Zap } from "lucide-react";
import Panel from "@/components/Panel";
import { useI18n } from "@/lib/i18n/provider";

export default function Dashboard() {
  const { t } = useI18n();
  return (
    <div className="grid gap-6">
      <motion.section
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-blob border border-violet/30 bg-gradient-to-br from-plum to-ink p-8 md:p-12"
      >
        <div aria-hidden className="absolute -right-10 -top-10 select-none text-[14rem] font-bold leading-none text-violet/10">
          ∑
        </div>
        <h1 className="max-w-2xl text-4xl font-bold text-white md:text-5xl">{t("home.welcome")}</h1>
        <p className="mt-3 max-w-xl text-lg text-mist/80">{t("home.tagline")}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/signup" className="btn-primary">{t("home.cta.signup")}</Link>
          <Link href="/formulas" className="btn-ghost">{t("home.cta.browse")}</Link>
        </div>
      </motion.section>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <Panel title={t("home.daily")} icon={Zap} empty={t("home.daily.empty")} />
        <Panel title={t("home.xp")} icon={Sparkles} empty={t("home.xp.empty")} />
        <Panel title={t("home.leaderboard")} icon={Trophy} empty={t("home.leaderboard.empty")} />
        <Panel title={t("home.recent")} icon={Clock} empty={t("home.recent.empty")} />
        <Panel title={t("home.favorites")} icon={Heart} empty={t("home.favorites.empty")} />
        <Panel title={t("home.friends")} icon={Users} empty={t("home.friends.empty")} />
      </div>
    </div>
  );
}
