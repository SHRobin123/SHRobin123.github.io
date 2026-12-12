import { Code2 } from "lucide-react";
import socialLinks, { codingProfiles } from "../data/socialLinks";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";

/** Row of icon links. Links without a URL are hidden. */
export default function SocialLinks({ includeCoding = true, className = "" }) {
  const links = [
    { label: socialLinks.github.label, url: socialLinks.github.url, icon: GithubIcon },
    { label: socialLinks.linkedin.label, url: socialLinks.linkedin.url, icon: LinkedinIcon },
  ];
  const coding = includeCoding ? codingProfiles.filter((platform) => platform.url) : [];

  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {links
        .filter((link) => link.url)
        .map(({ label, url, icon: LinkIcon }) => (
          <li key={label}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`}
              title={label}
              className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
            >
              <LinkIcon className="size-[18px]" />
            </a>
          </li>
        ))}
      {coding.map((platform) => (
        <li key={platform.id}>
          <a
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-sm text-slate-300 transition hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
          >
            <Code2 className="size-4" aria-hidden="true" />
            {platform.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
