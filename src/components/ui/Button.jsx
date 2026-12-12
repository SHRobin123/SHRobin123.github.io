import { Clock } from "lucide-react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium whitespace-nowrap transition duration-200 select-none";

const sizes = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm sm:text-[0.95rem]",
};

const variants = {
  primary:
    "bg-linear-to-r from-violet-strong to-[#4f6bf0] text-white shadow-[0_10px_30px_-12px_rgba(116,98,240,0.8)] hover:brightness-110 hover:-translate-y-0.5",
  secondary:
    "border border-white/12 bg-white/[0.04] text-slate-100 hover:border-white/25 hover:bg-white/[0.08] hover:-translate-y-0.5",
  ghost: "text-slate-300 hover:bg-white/[0.06] hover:text-white",
};

/**
 * A link styled as a button.
 * External links (http/https) automatically open in a new tab with safe
 * `rel` attributes.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  icon: LeadingIcon,
  trailingIcon: TrailingIcon,
  className = "",
  ...rest
}) {
  const isExternal = /^https?:\/\//.test(href);
  const externalProps = isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a
      href={href}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...externalProps}
      {...rest}
    >
      {LeadingIcon && <LeadingIcon className="size-4 shrink-0" aria-hidden="true" />}
      {children}
      {TrailingIcon && <TrailingIcon className="size-4 shrink-0" aria-hidden="true" />}
      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** A clearly labelled, non-interactive "coming soon" state. */
export function ComingSoon({ children, size = "md", className = "" }) {
  return (
    <span
      className={`${base} ${sizes[size]} cursor-default border border-dashed border-white/12 text-slate-400 ${className}`}
    >
      <Clock className="size-4 shrink-0" aria-hidden="true" />
      {children}
    </span>
  );
}
