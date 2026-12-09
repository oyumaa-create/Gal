"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/lib/i18n/provider";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Target,
  X,
} from "lucide-react";

const QUESTIONS = [
  {
    grade: { mn: "5-р анги", en: "Grade 5" },
    topic: { mn: "Тэгш өнцөгт", en: "Rectangle" },
    prompt: { mn: "Урт нь 7 см, өргөн нь 4 см тэгш өнцөгтийн талбай хэд вэ?", en: "What is the area of a rectangle that is 7 cm long and 4 cm wide?" },
    options: [{ mn: "22 см²", en: "22 cm²" }, { mn: "28 см²", en: "28 cm²" }, { mn: "11 см²", en: "11 cm²" }, { mn: "24 см²", en: "24 cm²" }],
    answer: 1,
    explanation: { mn: "Тэгш өнцөгтийн талбайг уртыг өргөнөөр үржүүлж олно: 7 × 4 = 28 см².", en: "Area = length × width: 7 × 4 = 28 cm²." },
  },
  {
    grade: { mn: "5-р анги", en: "Grade 5" },
    topic: { mn: "Бутархай", en: "Fractions" },
    prompt: { mn: "3/5 + 1/5 хэд вэ?", en: "What is 3/5 + 1/5?" },
    options: [{ mn: "4/10", en: "4/10" }, { mn: "4/5", en: "4/5" }, { mn: "3/10", en: "3/10" }, { mn: "1/5", en: "1/5" }],
    answer: 1,
    explanation: { mn: "Хуваарь ижил тул хүртвэрүүдийг нэмнэ: 3/5 + 1/5 = 4/5.", en: "The denominators are the same, so add the numerators: 3/5 + 1/5 = 4/5." },
  },
  {
    grade: { mn: "6-р анги", en: "Grade 6" },
    topic: { mn: "Хувь", en: "Percentages" },
    prompt: { mn: "150-ийн 20% хэд вэ?", en: "What is 20% of 150?" },
    options: [{ mn: "20", en: "20" }, { mn: "25", en: "25" }, { mn: "30", en: "30" }, { mn: "35", en: "35" }],
    answer: 2,
    explanation: { mn: "20% = 20/100. Тэгэхээр 150 × 20/100 = 30.", en: "20% = 20/100, so 150 × 20/100 = 30." },
  },
  {
    grade: { mn: "7-р анги", en: "Grade 7" },
    topic: { mn: "Зэрэг", en: "Exponents" },
    prompt: { mn: "2³ × 2²-ыг нэг зэрэг болгон бичээрэй.", en: "Write 2³ × 2² as a single power." },
    options: [{ mn: "2⁵", en: "2⁵" }, { mn: "2⁶", en: "2⁶" }, { mn: "4⁵", en: "4⁵" }, { mn: "2¹", en: "2¹" }],
    answer: 0,
    explanation: { mn: "Ижил суурьтай зэргүүдийг үржүүлэхэд зэргүүдийг нэмнэ: 2³ × 2² = 2⁽³⁺²⁾ = 2⁵.", en: "When multiplying powers with the same base, add the exponents: 2³ × 2² = 2⁽³⁺²⁾ = 2⁵." },
  },
  {
    grade: { mn: "8-р анги", en: "Grade 8" },
    topic: { mn: "Пифагорын теорем", en: "Pythagorean theorem" },
    prompt: { mn: "Тэгш өнцөгт гурвалжны катетууд 6 ба 8 бол гипотенуз хэд вэ?", en: "A right triangle has legs of lengths 6 and 8. What is the hypotenuse?" },
    options: [{ mn: "9", en: "9" }, { mn: "10", en: "10" }, { mn: "12", en: "12" }, { mn: "14", en: "14" }],
    answer: 1,
    explanation: { mn: "Пифагорын теоремоор c² = 6² + 8² = 36 + 64 = 100. Тэгэхээр c = 10.", en: "By the Pythagorean theorem, c² = 6² + 8² = 36 + 64 = 100, so c = 10." },
  },
] as const;

export default function DailyChallenge() {
  const { t, lang } = useI18n();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [complete, setComplete] = useState(false);

  const question = QUESTIONS[questionIndex];

  function checkAnswer() {
    if (selected === null || checked) return;
    if (selected === question.answer) setScore((current) => current + 1);
    setChecked(true);
  }

  function continueChallenge() {
    if (questionIndex === QUESTIONS.length - 1) {
      setComplete(true);
      return;
    }
    setQuestionIndex((current) => current + 1);
    setSelected(null);
    setChecked(false);
  }

  function restartChallenge() {
    setQuestionIndex(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setComplete(false);
  }

  return (
    <div className="mx-auto max-w-4xl pb-12">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 rounded-xl px-2 py-2 font-bold text-mist transition hover:bg-white hover:text-ink"
      >
        <ArrowLeft size={18} aria-hidden />
        {t("daily.home")}
      </Link>

      <section className="relative overflow-hidden rounded-[2rem] border border-[#D5EDDD] bg-gradient-to-br from-white via-[#F2FFF6] to-[#DFF7E8] p-6 shadow-[0_7px_0_#C8EAD4] md:p-9">
        <div aria-hidden className="pointer-events-none absolute -right-10 -top-14 text-[12rem] font-black leading-none text-[#58CC7D]/10">
          +
        </div>
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D5EDDD] bg-white px-4 py-2 text-sm font-extrabold text-[#398655]">
              <Target size={17} aria-hidden />
              {t("daily.today")}
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF3C4] px-4 py-2 text-sm font-extrabold text-[#8F6800]">
              <Award size={17} aria-hidden />
              {t("daily.questionCount", { count: QUESTIONS.length })}
            </div>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-ink md:text-5xl">
            {t("daily.title")}
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-mist md:text-lg">
            {t("daily.subtitle")}
          </p>
        </div>
      </section>

      <section className="mt-8 rounded-[2rem] border-2 border-[#DCECE1] border-b-[7px] bg-white p-5 md:p-8">
        {complete ? (
          <div className="mx-auto max-w-lg py-8 text-center" aria-live="polite">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-[1.75rem] bg-[#FFF3C4] text-[#A87900]">
              <Award size={42} aria-hidden />
            </div>
            <p className="mt-5 text-sm font-extrabold uppercase tracking-[.15em] text-[#398655]">
              {t("daily.complete")}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-ink">
              {score === QUESTIONS.length ? t("daily.perfect") : t("daily.goodJob")}
            </h2>
            <p className="mt-3 text-lg text-mist">
              {t("daily.scoreResult", { score, total: QUESTIONS.length })}
            </p>
            <div className="mx-auto mt-6 flex max-w-sm items-center justify-center gap-2 rounded-2xl bg-[#F2FFF6] px-4 py-3 font-bold text-[#398655]">
              <Sparkles size={19} aria-hidden />
              {t("daily.encouragement")}
            </div>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button onClick={restartChallenge} className="btn-primary">
                <RotateCcw size={17} aria-hidden />
                {t("daily.retry")}
              </button>
              <Link href="/formulas" className="btn-ghost">
                <BookOpen size={17} aria-hidden />
                {t("daily.viewFormulas")}
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-extrabold text-mist">
                {t("daily.question")} <span className="text-ink">{String(questionIndex + 1).padStart(2, "0")}</span>
                <span className="mx-1 text-[#A8B9AC]">/</span>
                {String(QUESTIONS.length).padStart(2, "0")}
              </p>
              <span className="rounded-full bg-[#F2F8F3] px-3 py-1 text-xs font-extrabold text-mist">
                {question.grade[lang]} · {question.topic[lang]}
              </span>
            </div>
            <div
              className="mt-3 h-3 overflow-hidden rounded-full bg-[#E8F2EB]"
              role="progressbar"
              aria-label={t("daily.progress")}
              aria-valuemin={0}
              aria-valuemax={QUESTIONS.length}
              aria-valuenow={questionIndex + (checked ? 1 : 0)}
            >
              <div
                className="h-full rounded-full bg-[#58CC7D] transition-all"
                style={{ width: `${((questionIndex + (checked ? 1 : 0)) / QUESTIONS.length) * 100}%` }}
              />
            </div>

            <h2 className="mt-8 max-w-3xl text-2xl font-extrabold leading-snug text-ink md:text-3xl">
              {question.prompt[lang]}
            </h2>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {question.options.map((option, index) => {
                const isCorrect = checked && index === question.answer;
                const isWrong = checked && selected === index && index !== question.answer;
                const isSelected = selected === index;
                const stateStyle = isCorrect
                  ? "border-[#58CC7D] bg-[#E7F9EC] text-[#247A41]"
                  : isWrong
                    ? "border-[#F0A9A2] bg-[#FFF0EE] text-[#A4433A]"
                    : isSelected
                      ? "border-[#58CC7D] bg-[#F2FFF6] text-ink"
                      : "border-[#DCECE1] bg-white text-ink hover:border-[#9BD7AC] hover:bg-[#F7FCF8]";

                return (
                  <button
                    key={index}
                    type="button"
                    aria-pressed={isSelected}
                    disabled={checked}
                    onClick={() => setSelected(index)}
                    className={`flex min-h-16 items-center justify-between gap-3 rounded-2xl border-2 border-b-4 px-5 py-3 text-left font-bold transition disabled:cursor-default ${stateStyle}`}
                  >
                    <span>{option[lang]}</span>
                    {isCorrect && <Check size={20} aria-label={t("daily.correctAnswer")} />}
                    {isWrong && <X size={20} aria-label={t("daily.wrongAnswer")} />}
                  </button>
                );
              })}
            </div>

            {checked && (
              <div
                className={`mt-5 flex gap-3 rounded-2xl p-4 ${
                  selected === question.answer
                    ? "bg-[#E7F9EC] text-[#247A41]"
                    : "bg-[#FFF6DF] text-[#795A16]"
                }`}
                aria-live="polite"
              >
                <Lightbulb className="mt-0.5 shrink-0" size={20} aria-hidden />
                <div>
                  <p className="font-extrabold">
                    {selected === question.answer ? t("daily.correct") : t("daily.tryTogether")}
                  </p>
                  <p className="mt-1 leading-relaxed">{question.explanation[lang]}</p>
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8F0EA] pt-5">
              <p className="text-sm font-bold text-mist">
                {t("daily.score")}: <span className="text-ink">{score}</span>
              </p>
              <button
                type="button"
                disabled={!checked && selected === null}
                onClick={checked ? continueChallenge : checkAnswer}
                className="btn-primary min-w-40 disabled:cursor-not-allowed disabled:border-[#D9E5DC] disabled:bg-[#D9E5DC] disabled:text-[#84968A] disabled:shadow-none"
              >
                {checked
                  ? questionIndex === QUESTIONS.length - 1
                    ? t("daily.results")
                    : t("daily.next")
                  : t("daily.checkAnswer")}
                {checked && <ArrowRight size={17} aria-hidden />}
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
