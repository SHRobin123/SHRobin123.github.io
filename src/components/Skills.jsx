import skillCategories from "../data/skills";
import Icon from "./ui/Icon";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section border-t border-white/[0.05] bg-ink-900/60">
      <div className="container-page">
        <SectionHeading
          eyebrow="Skills"
          id="skills-title"
          title="Tools I work with"
          description="The languages, technologies, and fundamentals I use to build projects and solve problems, plus what I'm learning next."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal
              key={category.title}
              delay={(index % 3) * 80}
              className={`group rounded-2xl border p-6 transition-colors duration-300 ${
                category.learning
                  ? "border-dashed border-cyan/25 bg-cyan/[0.03] hover:border-cyan/45"
                  : "border-white/[0.07] bg-ink-850/80 hover:border-white/15"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`grid size-10 place-items-center rounded-xl ${
                    category.learning ? "bg-cyan/10 text-cyan" : "bg-violet/10 text-violet"
                  }`}
                >
                  <Icon name={category.icon} className="size-5" />
                </span>
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-sm text-slate-200"
                  >
                    {skill.name}
                    {skill.level && (
                      <span className="rounded bg-white/[0.06] px-1.5 font-mono text-[0.68rem] text-slate-400">
                        {skill.level}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
