import { Download } from "lucide-react";
import profile from "../../data/profile";
import useFileAvailable from "../../hooks/useFileAvailable";
import { ButtonLink, ComingSoon } from "./Button";

/**
 * "Download CV" button. It only appears once public/resume.pdf exists;
 * until then a "CV Coming Soon" label is shown instead.
 */
export default function ResumeButton({ label = "Download CV", variant = "primary", size = "md", className = "" }) {
  const status = useFileAvailable(profile.resumePath, "pdf");

  if (status === "available") {
    return (
      <ButtonLink
        href={profile.resumePath}
        download={profile.resumeDownloadName}
        variant={variant}
        size={size}
        icon={Download}
        className={className}
      >
        {label}
      </ButtonLink>
    );
  }

  if (status === "missing") {
    return (
      <ComingSoon size={size} className={className}>
        CV Coming Soon
      </ComingSoon>
    );
  }

  // While checking, reserve the space so the layout doesn't jump.
  const placeholderSize = size === "sm" ? "h-9 w-32" : "h-11 w-44";
  return <span className={`inline-block ${placeholderSize} ${className}`} aria-hidden="true" />;
}
