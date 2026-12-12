/* =====================================================================
   SKILLS
   ---------------------------------------------------------------------
   Each category has a title, an icon, and a list of skills.

   To ADD a skill:     add  { name: "Skill Name" },  to a category's list.
   To REMOVE a skill:  delete its line.
   To ADD a category:  copy a whole { ... } block and change it.

   OPTIONAL skill level:
     { name: "React", level: "Intermediate" }
   A level is only displayed if you write one. Use honest labels such as
   "Beginner", "Intermediate", or "Advanced".

   Available icon names:
     Award, BookOpen, Brain, Briefcase, Code2, Cpu, Database,
     GraduationCap, Layers, Layout, Lightbulb, Puzzle, Rocket, Sparkles,
     Sprout, Target, Terminal, Wrench, Zap
   (More can be added in src/components/ui/Icon.jsx.) If a name is not
   in the list, a default icon is shown instead.
   ===================================================================== */

const skillCategories = [
  {
    title: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "C" },
      { name: "C++" },
      { name: "Python" },
      { name: "Java" },
      { name: "JavaScript" },
    ],
  },
  {
    title: "Frontend Development",
    icon: "Layout",
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript (ES6+)" },
      { name: "React" },
      { name: "Tailwind CSS" },
      { name: "Responsive Design" },
      { name: "REST APIs" },
    ],
  },
  {
    title: "Backend & Databases",
    icon: "Database",
    skills: [{ name: "Node.js" }, { name: "MySQL" }, { name: "PostgreSQL" }],
  },
  {
    title: "Tools",
    icon: "Wrench",
    skills: [{ name: "Git" }, { name: "GitHub" }, { name: "VS Code" }],
  },
  {
    title: "Computer Science",
    icon: "Cpu",
    skills: [
      { name: "Data Structures" },
      { name: "Algorithms" },
      { name: "Object-Oriented Programming" },
      { name: "Problem Solving" },
    ],
  },
  {
    title: "Currently Learning",
    icon: "Sprout",
    // These are shown as learning interests, not as professional experience.
    learning: true,
    skills: [
      { name: "Next.js" },
      { name: "Backend Engineering" },
      { name: "Artificial Intelligence" },
    ],
  },
];

export default skillCategories;
