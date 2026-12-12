import { ArrowRight, Mail, Trophy } from "lucide-react";
import profile from "../data/profile";
import { ButtonLink } from "./ui/Button";
import ProfileImage from "./ui/ProfileImage";
import ResumeButton from "./ui/ResumeButton";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-4rem)] items-center py-16 sm:py-20"
    >
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        <div>
          <p className="font-mono text-sm font-medium tracking-[0.25em] text-cyan">HELLO, I'M</p>
          <h1
            id="hero-title"
            className="mt-4 text-[2.6rem] leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-[4.25rem]"
          >
            {profile.name}
          </h1>
          <p className="text-gradient mt-5 font-display text-xl font-semibold sm:text-2xl">{profile.headline}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.heroDescription}
          </p>

          <p className="mt-7 inline-flex items-center gap-3 rounded-full border border-violet/25 bg-violet/[0.08] py-1.5 pr-4 pl-1.5 text-sm text-slate-200">
            <span className="grid size-7 place-items-center rounded-full bg-violet/20 text-violet">
              <Trophy className="size-3.5" aria-hidden="true" />
            </span>
            <span>
              <strong className="font-semibold text-white">{profile.achievement.value}</strong>{" "}
              {profile.achievement.label}
            </span>
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#projects" trailingIcon={ArrowRight}>
              Explore My Projects
            </ButtonLink>
            <ResumeButton label="Download My CV" variant="secondary" />
            <ButtonLink href="#contact" variant="ghost" icon={Mail}>
              Contact Me
            </ButtonLink>
          </div>

          <SocialLinks className="mt-9" />
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-[22rem] lg:max-w-[25rem]">
          <div
            aria-hidden="true"
            className="absolute -inset-px rounded-[2rem] bg-linear-to-br from-violet/60 via-white/5 to-cyan/50"
          />
          <div className="relative rounded-[2rem] bg-ink-900 p-2.5">
            <ProfileImage className="aspect-square w-full rounded-[1.6rem]" textClassName="text-8xl" />
          </div>

          {/* Small decorative code card */}
          <div
            aria-hidden="true"
            className="absolute -bottom-6 -left-4 hidden rounded-xl border border-white/10 bg-ink-850/95 px-4 py-3 font-mono text-[0.72rem] leading-5 shadow-2xl shadow-black/40 sm:block lg:-left-10"
          >
            <span className="text-violet">while</span> <span className="text-slate-400">(</span>
            <span className="text-slate-200">learning</span>
            <span className="text-slate-400">) {"{"}</span>
            <br />
            <span className="pl-4 text-cyan">build</span>
            <span className="text-slate-400">();</span> <span className="text-cyan">solve</span>
            <span className="text-slate-400">();</span>
            <br />
            <span className="text-slate-400">{"}"}</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to the About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full p-2 text-slate-500 transition hover:text-slate-300 md:block [@media(max-height:760px)]:hidden"
      >
        <span className="flex h-9 w-5.5 justify-center rounded-full border-2 border-current pt-1.5">
          <span className="animate-scroll-dot block size-1 rounded-full bg-current" />
        </span>
      </a>
    </section>
  );
}
