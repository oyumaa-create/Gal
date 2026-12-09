"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Clock,
  Flame,
  Heart,
  Sparkles,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";

type LearningPath = {
  href: string;
  title: string;
  description: string;
  badge: string;
  icon: LucideIcon;
  tone: string;
};

export default function Dashboard() {
  const { t } = useI18n();
  const paths: LearningPath[] = [
    {
      href: "/formulas",
      title: t("nav.formulas"),
      description: t("home.formulas.description"),
      badge: t("home.badge.ready"),
      icon: BookOpen,
      tone: "bg-[#E3F8EA] text-[#247A41]",
    },
    {
      href: "/daily",
      title: t("home.daily"),
      description: t("home.daily.path"),
      badge: t("home.badge.soon"),
      icon: Zap,
      tone: "bg-[#FFF3C4] text-[#9A6B00]",
    },
    {
      href: "/signup",
      title: t("home.xp"),
      description: t("home.xp.path"),
      badge: t("home.badge.soon"),
      icon: Sparkles,
      tone: "bg-[#E9E8FF] text-[#6252A6]",
    },
    {
      href: "/leaderboard",
      title: t("home.leaderboard"),
      description: t("home.leaderboard.path"),
      badge: t("home.badge.soon"),
      icon: Trophy,
      tone: "bg-[#FFE9D9] text-[#A65B29]",
    },
    {
      href: "/friends",
      title: t("home.friends"),
      description: t("home.friends.path"),
      badge: t("home.badge.soon"),
      icon: Users,
      tone: "bg-[#DFF4FF] text-[#267495]",
    },
    {
      href: "/battle",
      title: t("nav.battle"),
      description: t("home.battle.path"),
      badge: t("home.badge.soon"),
      icon: Flame,
      tone: "bg-[#FFE5E2] text-[#B94E41]",
    },
  ];

  return (
    <div className="dashboard grid gap-10 pb-10">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative isolate overflow-hidden rounded-[2rem] border border-[#D5EDDD] bg-gradient-to-br from-white via-[#F2FFF6] to-[#DFF7E8] p-6 shadow-[0_7px_0_#C8EAD4] md:p-12"
      >
        <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D5EDDD] bg-white px-4 py-2 text-sm font-bold text-[#398655] shadow-sm">
              <Sparkles size={16} aria-hidden />
              {t("home.eyebrow")}
            </span>
            <h1 className="font-comic mt-5 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-ink md:text-6xl">
              {t("home.welcome")}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-mist md:text-xl">
              {t("home.tagline")}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/formulas" className="btn-primary">
                {t("home.start")}
                <ArrowRight size={18} aria-hidden />
              </Link>
              <Link href="/daily" className="btn-ghost">
                {t("nav.daily")}
              </Link>
            </div>
          </div>

          <div aria-hidden className="relative mx-auto w-full max-w-sm py-4">
            <div className="absolute -left-2 top-7 grid h-14 w-14 -rotate-12 place-items-center rounded-2xl border-b-4 border-[#E6C04F] bg-[#FFE58A] text-[#876500] shadow-md">
              <Sparkles size={26} />
            </div>
            <div className="absolute -right-2 top-14 grid h-12 w-12 rotate-12 place-items-center rounded-full border-b-4 border-[#29964F] bg-[#58CC7D] text-white shadow-md">
              <Heart size={22} fill="currentColor" />
            </div>
            <div className="rounded-[2rem] border-2 border-[#D6EDDE] border-b-[7px] border-b-[#C8EAD4] bg-white p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#E3F8EA] text-[#27934C]">
                  <Calculator size={27} />
                </span>
                <span className="rounded-full bg-[#FFF3C4] px-3 py-1 text-xs font-extrabold text-[#916700]">
                  {t("home.hero.label")}
                </span>
              </div>
              <div className="mt-6 rounded-2xl bg-[#F4FBF6] p-5 text-center">
                <p className="text-sm font-bold text-mist">{t("home.hero.question")}</p>
                <p className="mt-2 text-4xl font-extrabold tracking-wide text-ink">
                  3 × 7 <span className="text-[#58CC7D]">= ?</span>
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-2xl border-2 border-[#D5EDDD] bg-white px-4 py-3">
                <span className="font-bold text-ink">21</span>
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#58CC7D] text-white">
                  <ArrowRight size={18} />
                </span>
              </div>
            </div>
            <div className="absolute -bottom-2 right-5 grid h-12 w-12 rotate-6 place-items-center rounded-2xl border-b-4 border-[#2794C1] bg-[#76D3F2] text-white shadow-md">
              <Zap size={24} fill="currentColor" />
            </div>
          </div>
        </div>
      </motion.section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
              {t("home.paths.title")}
            </h2>
            <p className="mt-1 text-mist">{t("home.paths.subtitle")}</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#DCECE1] bg-white px-4 py-2 text-sm font-bold text-[#398655]">
            <Clock size={16} aria-hidden />
            {t("home.hero.label")}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {paths.map(({ href, title, description, badge, icon: Icon, tone }, index) => (
            <motion.div
              key={href}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
            >
              <Link
                href={href}
                className="group flex h-full min-h-48 flex-col rounded-[1.5rem] border-2 border-[#DCECE1] border-b-[6px] bg-white p-5 transition hover:-translate-y-1 hover:border-[#B9E5C6] hover:border-b-[#58CC7D] hover:shadow-lg focus-visible:outline-[#36B45E]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tone}`}>
                    <Icon size={24} aria-hidden />
                  </span>
                  <span className="rounded-full bg-[#F2F8F3] px-3 py-1 text-xs font-extrabold text-mist">
                    {badge}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-ink">{title}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-mist">{description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[#29964F]">
                  {t("home.card.open")}
                  <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
