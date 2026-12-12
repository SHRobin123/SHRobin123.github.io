import profile from "../data/profile";
import Icon from "./ui/Icon";
import ProfileImage from "./ui/ProfileImage";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section border-t border-white/[0.05]">
      <div className="container-page">
        <SectionHeading
          eyebrow="About me"
          id="about-title"
          title="Curious, consistent, and building every day"
        />

        <div className={`grid gap-12 ${profile.showPhotoInAbout ? "lg:grid-cols-[18rem_1fr] lg:gap-16" : ""}`}>
          {profile.showPhotoInAbout && (
            <Reveal className="mx-auto w-full max-w-[18rem]">
              <ProfileImage className="aspect-[4/5] w-full rounded-2xl border border-white/[0.07]" textClassName="text-7xl" />
            </Reveal>
          )}

          <div>
            <Reveal className="space-y-5 text-base leading-relaxed text-slate-300 sm:text-[1.05rem]">
              {profile.about.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </Reveal>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {profile.highlights.map((item, index) => (
                <Reveal as="li" key={item.title} delay={index * 70} className="card flex items-start gap-4 p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet/10 text-violet">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <span>
                    <span className="block font-display font-semibold text-white">{item.title}</span>
                    <span className="mt-0.5 block text-sm text-slate-400">{item.text}</span>
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
