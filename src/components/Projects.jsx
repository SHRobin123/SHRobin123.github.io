import { useMemo, useState } from "react";
import { ChevronDown, SearchX } from "lucide-react";
import allProjects, { showStarterProjects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import SectionHeading from "./ui/SectionHeading";

// How many cards are shown before the "Show all projects" button
const INITIAL_VISIBLE = 9;

// Featured projects first, then by id
const projects = allProjects
  .filter((project) => showStarterProjects || !project.starter)
  .map((project) => ({ technologies: [], ...project }))
  .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.id - b.id);

// Filter buttons are created automatically from the project categories
const categories = ["All", ...new Set(projects.map((project) => project.category).filter(Boolean))];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = useMemo(
    () =>
      activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory),
    [activeCategory]
  );
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);

  const selectCategory = (category) => {
    setActiveCategory(category);
    setShowAll(false);
  };

  return (
    <section id="projects" aria-labelledby="projects-title" className="section border-t border-white/[0.05]">
      <div className="container-page">
        <SectionHeading
          eyebrow="Projects"
          id="projects-title"
          title="Things I've built"
          description="A selection of my web projects. Open any card for more details, a live demo, or the source code."
        />

        <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => {
            const count =
              category === "All" ? projects.length : projects.filter((p) => p.category === category).length;
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => selectCategory(category)}
                className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm transition ${
                  active
                    ? "border-violet/50 bg-violet/15 text-white"
                    : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {category}
                <span className={`font-mono text-xs ${active ? "text-violet-200" : "text-slate-500"}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visible.length} of {filtered.length} projects
          {activeCategory !== "All" ? ` in ${activeCategory}` : ""}.
        </p>

        {filtered.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} onOpenDetails={setSelectedProject} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="card flex flex-col items-center px-6 py-16 text-center">
            <SearchX className="size-8 text-slate-500" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-semibold">
              {activeCategory === "All" ? "No projects to show yet" : "No projects in this category yet"}
            </h3>
            <p className="mt-2 max-w-sm text-sm text-slate-400">New work is on the way. Please check back soon.</p>
            {activeCategory !== "All" && (
              <button
                type="button"
                onClick={() => selectCategory("All")}
                className="mt-6 rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 hover:border-white/30"
              >
                Show all projects
              </button>
            )}
          </div>
        )}

        {filtered.length > INITIAL_VISIBLE && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              aria-expanded={showAll}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 text-sm font-medium text-slate-100 transition hover:border-white/25 hover:bg-white/[0.08]"
            >
              {showAll ? "Show fewer projects" : `Show all ${filtered.length} projects`}
              <ChevronDown
                className={`size-4 transition ${showAll ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
