import { ArrowUp } from "lucide-react";
import profile from "../data/profile";
import navigation from "../data/navigation";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-ink-950">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_auto]">
        <div>
          <p className="font-display text-xl font-semibold text-white">{profile.name}</p>
          <p className="mt-1 text-sm text-cyan/90">{profile.title}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">{profile.shortIntro}</p>
          <SocialLinks className="mt-6" />
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-slate-200">Quick links</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-slate-400 transition hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:text-right">
          <a
            href="#home"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/12 px-4 text-sm text-slate-200 transition hover:border-white/25 hover:bg-white/[0.05]"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
            Back to top
          </a>
        </div>
      </div>

      <div className="border-t border-white/[0.05]">
        <p className="container-page py-6 text-xs text-slate-500">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
