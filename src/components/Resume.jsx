import { Eye, FileText } from "lucide-react";
import profile from "../data/profile";
import socialLinks from "../data/socialLinks";
import useFileAvailable from "../hooks/useFileAvailable";
import { ButtonLink } from "./ui/Button";
import { LinkedinIcon } from "./ui/BrandIcons";
import Reveal from "./ui/Reveal";
import ResumeButton from "./ui/ResumeButton";

export default function Resume() {
  const status = useFileAvailable(profile.resumePath, "pdf");

  return (
    <section id="resume" aria-labelledby="resume-title" className="section border-t border-white/[0.05]">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-linear-to-br from-ink-850 via-ink-850 to-[#0d1d33] p-8 sm:p-12">
          <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50" />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-5">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-cyan/10 text-cyan">
                <FileText className="size-7" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-xs font-medium tracking-[0.2em] text-cyan uppercase">Resume</p>
                <h2 id="resume-title" className="mt-2 text-2xl font-semibold sm:text-3xl">
                  My CV
                </h2>
                <p className="mt-3 max-w-lg text-slate-400">
                  {status === "missing"
                    ? "My CV is being finalised and will be available to download here soon. In the meantime, my LinkedIn profile has an up-to-date overview."
                    : "A concise summary of my education, skills, and projects, ready to download as a PDF."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 md:justify-end">
              <ResumeButton />
              {status === "available" && (
                <ButtonLink href={profile.resumePath} variant="secondary" icon={Eye} target="_blank" rel="noopener">
                  View in browser
                </ButtonLink>
              )}
              {status === "missing" && socialLinks.linkedin.url && (
                <ButtonLink href={socialLinks.linkedin.url} variant="secondary" icon={LinkedinIcon}>
                  View LinkedIn
                </ButtonLink>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
