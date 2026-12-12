import { ArrowUpRight, FolderGit2 } from "lucide-react";
import projects, { showStarterProjects } from "../data/projects";
import socialLinks from "../data/socialLinks";
import { ButtonLink } from "./ui/Button";
import { GithubIcon } from "./ui/BrandIcons";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

// Selected repositories are taken automatically from projects that have a
// githubUrl in src/data/projects.js (featured projects first, up to 6).
const repositories = projects
  .filter((project) => project.githubUrl && (showStarterProjects || !project.starter))
  .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.id - b.id)
  .slice(0, 6);

function repoName(url) {
  return url.replace(/^https?:\/\/(www\.)?github\.com\//, "").replace(/\/$/, "");
}

export default function GitHubSection() {
  const { url, username } = socialLinks.github;

  return (
    <section id="github" aria-labelledby="github-title" className="section border-t border-white/[0.05] bg-ink-900/60">
      <div className="container-page">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Open Source"
            id="github-title"
            title="Code on GitHub"
            description="My projects, practice work, and experiments live on GitHub. Feel free to explore how they're built."
          />
          {url && (
            <Reveal className="mb-12 shrink-0 sm:mb-14">
              <ButtonLink href={url} variant="secondary" icon={GithubIcon}>
                View GitHub Profile
              </ButtonLink>
              {username && <p className="mt-2 font-mono text-xs text-slate-500">github.com/{username}</p>}
            </Reveal>
          )}
        </div>

        <h3 className="mb-5 text-lg font-semibold">Selected repositories</h3>
        {repositories.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repositories.map((project) => (
              <li key={project.id}>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card group flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:border-white/20"
                >
                  <span className="flex items-center justify-between gap-3 text-slate-400">
                    <FolderGit2 className="size-5 text-violet" aria-hidden="true" />
                    <ArrowUpRight className="size-4 transition group-hover:text-white" aria-hidden="true" />
                  </span>
                  <span className="mt-4 font-display font-semibold text-white">{project.title}</span>
                  <span className="mt-1 truncate font-mono text-xs text-slate-500">{repoName(project.githubUrl)}</span>
                  <span className="mt-3 text-sm leading-relaxed text-slate-400">{project.shortDescription}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="card flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center">
            <FolderGit2 className="size-6 shrink-0 text-slate-500" aria-hidden="true" />
            <p className="text-sm text-slate-400">
              Selected repositories will be listed here soon. In the meantime, everything is available on my GitHub
              profile.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
