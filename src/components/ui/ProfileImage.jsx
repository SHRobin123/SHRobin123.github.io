import { useState } from "react";
import profile from "../../data/profile";

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/** Shows public/images/profile.jpg, or a monogram if the photo is missing. */
export default function ProfileImage({ className = "", textClassName = "text-6xl" }) {
  const [failed, setFailed] = useState(false);
  const showPhoto = profile.profileImage && !failed;

  if (showPhoto) {
    return (
      <img
        src={profile.profileImage}
        alt={`Portrait of ${profile.name}`}
        width="800"
        height="800"
        decoding="async"
        onError={() => setFailed(true)}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${profile.name} monogram`}
      className={`relative flex items-center justify-center overflow-hidden bg-linear-to-br from-[#1a1f45] via-ink-850 to-[#0c2236] ${className}`}
    >
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <span className={`text-gradient relative font-display font-bold tracking-tight ${textClassName}`}>
        {getInitials(profile.name)}
      </span>
    </div>
  );
}
