import Reveal from "./Reveal";

export default function SectionHeading({ id, eyebrow, title, description, align = "left" }) {
  const centered = align === "center";

  return (
    <Reveal className={`mb-12 max-w-2xl sm:mb-14 ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-cyan uppercase">
        <span className="h-px w-6 bg-cyan/60" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">{description}</p>
      )}
    </Reveal>
  );
}
