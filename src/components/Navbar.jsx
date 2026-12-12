import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import profile from "../data/profile";
import navigation from "../data/navigation";
import useActiveSection from "../hooks/useActiveSection";
import ResumeButton from "./ui/ResumeButton";

// Ids of every section that can be highlighted in the menu
const sectionIds = [
  "home",
  "about",
  "skills",
  "projects",
  "competitive-programming",
  "education",
  "github",
  "resume",
  "contact",
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape or when the screen becomes wide
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  const linkClass = (id) =>
    `rounded-lg px-3 py-2 text-sm transition-colors ${
      activeId === id ? "text-white" : "text-slate-400 hover:text-white"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || menuOpen
          ? "border-b border-white/[0.06] bg-ink-950/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#home" className="group flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-lg border border-violet/40 bg-violet/10 font-display text-sm font-bold text-violet transition group-hover:border-violet/70"
          >
            SR
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            {profile.logoText}
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navigation.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={linkClass(item.id)}
                aria-current={activeId === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ResumeButton size="sm" />
          </div>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg text-slate-200 hover:bg-white/[0.06] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div id="mobile-menu" hidden={!menuOpen} className="border-t border-white/[0.06] lg:hidden">
        <ul className="container-page flex flex-col py-3">
          {navigation.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className={`block rounded-lg px-3 py-3 text-base ${
                  activeId === item.id ? "bg-white/[0.05] text-white" : "text-slate-300 hover:bg-white/[0.04]"
                }`}
                aria-current={activeId === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="mt-2 px-1 pb-2 sm:hidden">
            <ResumeButton className="w-full" />
          </li>
        </ul>
      </div>
    </header>
  );
}
