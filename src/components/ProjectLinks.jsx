import { ExternalLink } from "lucide-react";
import { ButtonLink, ComingSoon } from "./ui/Button";
import { GithubIcon } from "./ui/BrandIcons";

function GithubGlyph(props) {
  return <GithubIcon className="size-4 shrink-0" {...props} />;
}

/** Live demo + source code buttons. Missing URLs show a "coming soon" label. */
export default function ProjectLinks({ project, size = "sm" }) {
  if (!project.liveUrl && !project.githubUrl) {
    return <ComingSoon size={size}>Demo &amp; code coming soon</ComingSoon>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {project.liveUrl ? (
        <ButtonLink href={project.liveUrl} size={size} icon={ExternalLink}>
          Live Demo
        </ButtonLink>
      ) : (
        <ComingSoon size={size}>Demo coming soon</ComingSoon>
      )}
      {project.githubUrl ? (
        <ButtonLink href={project.githubUrl} size={size} variant="secondary" icon={GithubGlyph}>
          Source Code
        </ButtonLink>
      ) : (
        <ComingSoon size={size}>Code coming soon</ComingSoon>
      )}
    </div>
  );
}
