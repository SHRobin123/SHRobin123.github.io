import { Trophy } from "lucide-react";
import profile from "../data/profile";
import { codingProfiles } from "../data/socialLinks";
import { ButtonLink, ComingSoon } from "./ui/Button";
import Icon from "./ui/Icon";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function CompetitiveProgramming() {
  const { summary, languages, strengths } = profile.competitiveProgramming;

  return (
    <section
      id="competitive-programming"
      aria-labelledby="cp-title"
      className="section border-t border-white/[0.05] bg-ink-900/60"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Competitive Programming"
          id="cp-title"
          title="Problem solving is my daily practice"
          description={summary}
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.35fr]">
          {/* Headline achievement */}
          <Reveal className="relative overflow-hidden rounded-2xl border border-violet/25 bg-linear-to-br from-violet/[0.14] via-ink-850 to-ink-850 p-7 sm:p-9">
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 size-56 rounded-full bg-violet/20 blur-3xl"
            />
            <span className="relative grid size-12 place-items-center rounded-xl bg-violet/20 text-violet">
              <Trophy className="size-6" aria-hidden="true" />
            </span>
            <p className="relative mt-8 font-display text-6xl font-bold tracking-tight text-white sm:text-7xl">
              {profile.achievement.value}
            </p>
            <p className="relative mt-2 text-lg font-medium text-slate-200">Problems Solved</p>
            <p className="relative mt-2 text-sm text-slate-400">
              Across {codingProfiles.map((platform) => platform.label).join(", ").replace(/, ([^,]*)$/, " and $1")}.
            </p>

            <p className="relative mt-8 text-xs font-medium tracking-wider text-slate-500 uppercase">
              Languages I solve in
            </p>
            <ul className="relative mt-3 flex flex-wrap gap-2">
              {languages.map((language) => (
                <li
                  key={language}
                  className="rounded-lg border border-white/10 bg-ink-950/50 px-3 py-1.5 font-mono text-sm text-slate-200"
                >
                  {language}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* What it builds */}
          <Reveal delay={80} className="card p-7 sm:p-9">
            <h3 className="text-lg font-semibold">What it has taught me</h3>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              {strengths.map((item) => (
                <li key={item.title} className="flex gap-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-cyan/10 text-cyan">
                    <Icon name={item.icon} className="size-[18px]" />
                  </span>
                  <span>
                    <span className="block font-medium text-white">{item.title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-slate-400">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Platforms */}
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {codingProfiles.map((platform, index) => (
            <Reveal as="li" key={platform.id} delay={index * 80} className="card flex flex-col p-6">
              <h3 className="text-lg font-semibold">{platform.label}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{platform.description}</p>
              <div className="mt-6">
                {platform.url ? (
                  <ButtonLink href={platform.url} variant="secondary" size="sm">
                    View {platform.label} profile
                  </ButtonLink>
                ) : (
                  <ComingSoon size="sm">Profile link coming soon</ComingSoon>
                )}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
