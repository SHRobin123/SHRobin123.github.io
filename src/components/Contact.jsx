import { useState } from "react";
import { CircleAlert, CircleCheck, Code2, Info, Mail, MapPin, Phone, Send } from "lucide-react";
import profile from "../data/profile";
import socialLinks, { codingProfiles } from "../data/socialLinks";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const emptyForm = { name: "", email: "", subject: "", message: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address, e.g. name@example.com.";
  if (values.message.trim().length < 10) errors.message = "Please write a message of at least 10 characters.";
  return errors;
}

function ContactMethod({ icon: MethodIcon, label, value, href }) {
  const content = (
    <>
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet/10 text-violet">
        <MethodIcon className="size-[18px]" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-slate-500">{label}</span>
        <span className="block truncate text-sm text-slate-200">{value}</span>
      </span>
    </>
  );

  if (!href) return <div className="flex items-center gap-3.5">{content}</div>;

  const isExternal = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className="flex items-center gap-3.5 rounded-xl transition hover:text-white [&:hover_.text-slate-200]:text-white"
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

export default function Contact() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const emailConfigured = Boolean(profile.email);

  const methods = [
    emailConfigured
      ? { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` }
      : { icon: Mail, label: "Email", value: "Email address coming soon" },
    socialLinks.linkedin.url && {
      icon: LinkedinIcon,
      label: "LinkedIn",
      value: "Sabbir Hossain Robin",
      href: socialLinks.linkedin.url,
    },
    socialLinks.github.url && {
      icon: GithubIcon,
      label: "GitHub",
      value: socialLinks.github.username || "GitHub profile",
      href: socialLinks.github.url,
    },
    ...codingProfiles
      .filter((platform) => platform.url)
      .map((platform) => ({ icon: Code2, label: platform.label, value: "Coding profile", href: platform.url })),
    profile.phone && {
      icon: Phone,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/[^\d+]/g, "")}`,
    },
    profile.location && { icon: MapPin, label: "Location", value: profile.location },
  ].filter(Boolean);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
    setResult(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setResult({ type: "error", text: "Please fix the highlighted fields and try again." });
      return;
    }

    // This website has no server, so the message is handed to the
    // visitor's own email app with everything filled in.
    const subject = values.subject.trim() || `Portfolio enquiry from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setResult({
      type: "success",
      text: "Your email app should now open with this message ready. Please press Send there to deliver it. This website does not send messages by itself.",
    });
  };

  const fieldClass = (name) =>
    `mt-2 w-full rounded-xl border bg-ink-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition focus:outline-none focus-visible:outline-2 focus-visible:outline-cyan ${
      errors[name] ? "border-rose-400/60" : "border-white/10 hover:border-white/20 focus:border-cyan/50"
    }`;

  const fields = [
    { name: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Your name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com" },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-white/[0.05] bg-ink-900/60">
      <div className="container-page">
        <SectionHeading
          eyebrow="Contact"
          id="contact-title"
          title="Let's work together"
          description="Have an opportunity, a project idea, or just want to talk about code? I'd be glad to hear from you."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="card self-start p-7 sm:p-8">
            <p className="text-slate-300">{profile.availability}</p>
            <div className="mt-7 space-y-5">
              {methods.map((method) => (
                <ContactMethod key={method.label} {...method} />
              ))}
            </div>
          </Reveal>

          <Reveal delay={80} className="card p-7 sm:p-8">
            <form noValidate onSubmit={handleSubmit} aria-describedby="form-note">
              {!emailConfigured && (
                <p
                  id="form-note"
                  className="mb-6 flex gap-3 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-4 text-sm text-amber-100/90"
                >
                  <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>
                    The contact form will be available soon. For now, please reach me on{" "}
                    {socialLinks.linkedin.url ? (
                      <a
                        href={socialLinks.linkedin.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-white underline underline-offset-2"
                      >
                        LinkedIn
                      </a>
                    ) : (
                      "LinkedIn"
                    )}
                    .
                  </span>
                </p>
              )}
              {emailConfigured && (
                <p id="form-note" className="mb-6 text-sm text-slate-400">
                  Submitting opens your own email app with the message filled in, addressed to {profile.email}.
                </p>
              )}

              <fieldset disabled={!emailConfigured} className="space-y-5 disabled:opacity-50">
                <legend className="sr-only">Send a message</legend>
                <div className="grid gap-5 sm:grid-cols-2">
                  {fields.map((field) => (
                    <div key={field.name}>
                      <label htmlFor={`contact-${field.name}`} className="text-sm font-medium text-slate-200">
                        {field.label} <span className="text-rose-300" aria-hidden="true">*</span>
                      </label>
                      <input
                        id={`contact-${field.name}`}
                        name={field.name}
                        type={field.type}
                        autoComplete={field.autoComplete}
                        placeholder={field.placeholder}
                        value={values[field.name]}
                        onChange={handleChange}
                        required
                        aria-invalid={Boolean(errors[field.name])}
                        aria-describedby={errors[field.name] ? `contact-${field.name}-error` : undefined}
                        className={fieldClass(field.name)}
                      />
                      {errors[field.name] && (
                        <p id={`contact-${field.name}-error`} className="mt-1.5 text-xs text-rose-300">
                          {errors[field.name]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="text-sm font-medium text-slate-200">
                    Subject <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="What's this about?"
                    value={values.subject}
                    onChange={handleChange}
                    className={fieldClass("subject")}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="text-sm font-medium text-slate-200">
                    Message <span className="text-rose-300" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me a little about your idea or opportunity…"
                    value={values.message}
                    onChange={handleChange}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className={`${fieldClass("message")} resize-y`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-rose-300">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-strong to-[#4f6bf0] px-6 text-sm font-medium text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:hover:brightness-100"
                >
                  <Send className="size-4" aria-hidden="true" />
                  Open in email app
                </button>
              </fieldset>

              <div aria-live="polite">
                {result && (
                  <p
                    className={`mt-5 flex gap-2.5 rounded-xl border p-4 text-sm ${
                      result.type === "success"
                        ? "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-100"
                        : "border-rose-400/25 bg-rose-400/[0.07] text-rose-100"
                    }`}
                  >
                    {result.type === "success" ? (
                      <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    )}
                    {result.text}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
