/* =====================================================================
   PROJECTS
   ---------------------------------------------------------------------
   Every project card on the website is generated from the list below.
   You never need to edit the gallery component — just edit this file.

   FIELDS
     id               A unique number (1, 2, 3 …). Never reuse a number.
     title            Project name.
     shortDescription One sentence shown on the card.
     fullDescription  Longer text shown when a visitor clicks "Details".
     category         Used for the filter buttons, e.g. "Frontend",
                      "Full Stack", "JavaScript", "React". New categories
                      appear in the filter automatically.
     technologies     List of tech badges, e.g. ["React", "Tailwind CSS"].
     image            Screenshot path, e.g. "/images/projects/techwave.png".
                      Put the image file in  public/images/projects/
                      If missing, a neat placeholder is shown instead.
     liveUrl          Live demo link. Leave "" if not deployed yet
                      (the button then shows "Demo coming soon").
     githubUrl        Source-code link. Leave "" to show "Code coming soon".
     featured         true = highlighted card + shown first.
     status           "Completed", "In Progress", or "Planned".
                      Leave "" to hide the status badge.
     starter          true = an editable starter slot, not a real project
                      yet. Starter slots are clearly labelled on the site.
                      Set to false (or delete the line) once you fill one in.

   ADD A NEW PROJECT (e.g. your 16th):
     Copy one whole { ... } block, paste it at the end of the list,
     give it a new id, and change the values. Don't forget the comma
     between blocks.
   ===================================================================== */

// Set to false to hide every project that still has  starter: true.
// Recommended once you have replaced the starter slots you need.
export const showStarterProjects = true;

const projects = [
  /* -----------------------------------------------------------------
     YOUR PROJECTS — titles provided; please fill in the details,
     technologies, and links. Nothing here has been invented.
     ----------------------------------------------------------------- */
  {
    id: 1,
    title: "TechWave",
    shortDescription: "Project summary coming soon.",
    fullDescription:
      "A detailed write-up of TechWave is coming soon.", // ← describe the purpose, key features, and how you built it,
    category: "Web App",
    technologies: [], // e.g. ["React", "Tailwind CSS"]
    image: "/images/projects/techwave.png",
    liveUrl: "",
    githubUrl: "",
    featured: true,
    status: "",
  },
  {
    id: 2,
    title: "GitHub Issues Tracker",
    shortDescription: "Project summary coming soon.",
    fullDescription:
      "A detailed write-up of GitHub Issues Tracker is coming soon.", // ← describe the purpose, key features, and how you built it,
    category: "Web App",
    technologies: [],
    image: "/images/projects/github-issues-tracker.png",
    liveUrl: "",
    githubUrl: "",
    featured: true,
    status: "",
  },
  {
    id: 3,
    title: "DigiTools",
    shortDescription: "Project summary coming soon.",
    fullDescription:
      "A detailed write-up of DigiTools is coming soon.", // ← describe the purpose, key features, and how you built it,
    category: "Web App",
    technologies: [],
    image: "/images/projects/digitools.png",
    liveUrl: "",
    githubUrl: "",
    featured: true,
    status: "",
  },
  {
    id: 4,
    title: "KeenKeeper",
    shortDescription: "Project summary coming soon.",
    fullDescription:
      "A detailed write-up of KeenKeeper is coming soon.", // ← describe the purpose, key features, and how you built it,
    category: "Web App",
    technologies: [],
    image: "/images/projects/keenkeeper.png",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    status: "",
  },
  {
    id: 5,
    title: "SunCart",
    shortDescription: "Project summary coming soon.",
    fullDescription:
      "A detailed write-up of SunCart is coming soon.", // ← describe the purpose, key features, and how you built it,
    category: "Web App",
    technologies: [],
    image: "/images/projects/suncart.png",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    status: "",
  },
  {
    id: 6,
    title: "DocAppoint",
    shortDescription: "Project summary coming soon.",
    fullDescription:
      "A detailed write-up of DocAppoint is coming soon.", // ← describe the purpose, key features, and how you built it,
    category: "Web App",
    technologies: [],
    image: "/images/projects/docappoint.png",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    status: "",
  },

  /* -----------------------------------------------------------------
     STARTER SLOTS — placeholders for your next projects.
     They are labelled "Starter slot" on the website. Replace the
     values and set  starter: false  when you add a real project.
     ----------------------------------------------------------------- */
  {
    id: 7,
    title: "Starter Slot 07",
    shortDescription: "An editable placeholder for a future frontend project.",
    fullDescription:
      "This is a reserved slot for an upcoming project. Details will be added soon.",
    category: "Frontend",
    technologies: ["HTML5", "CSS3"],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    status: "",
    starter: true,
  },
  {
    id: 8,
    title: "Starter Slot 08",
    shortDescription: "An editable placeholder for a future React project.",
    fullDescription:
      "This is a reserved slot for an upcoming project. Details will be added soon.",
    category: "React",
    technologies: ["React"],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    status: "",
    starter: true,
  },
  {
    id: 9,
    title: "Starter Slot 09",
    shortDescription: "An editable placeholder for a future JavaScript project.",
    fullDescription:
      "This is a reserved slot for an upcoming project. Details will be added soon.",
    category: "JavaScript",
    technologies: ["JavaScript"],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    status: "",
    starter: true,
  },
  {
    id: 10,
    title: "Starter Slot 10",
    shortDescription: "An editable placeholder for a future full-stack project.",
    fullDescription:
      "This is a reserved slot for an upcoming project. Details will be added soon.",
    category: "Full Stack",
    technologies: ["Node.js"],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    status: "",
    starter: true,
  },
  {
    id: 11,
    title: "Starter Slot 11",
    shortDescription: "An editable placeholder for a future algorithms project.",
    fullDescription:
      "This is a reserved slot for an upcoming project. Details will be added soon.",
    category: "Algorithms",
    technologies: ["C++"],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    status: "",
    starter: true,
  },
  {
    id: 12,
    title: "Starter Slot 12",
    shortDescription: "An editable placeholder for a future frontend project.",
    fullDescription:
      "This is a reserved slot for an upcoming project. Details will be added soon.",
    category: "Frontend",
    technologies: ["Tailwind CSS"],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    status: "",
    starter: true,
  },
  {
    id: 13,
    title: "Starter Slot 13",
    shortDescription: "An editable placeholder for a future React project.",
    fullDescription:
      "This is a reserved slot for an upcoming project. Details will be added soon.",
    category: "React",
    technologies: ["React", "REST APIs"],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    status: "",
    starter: true,
  },
  {
    id: 14,
    title: "Starter Slot 14",
    shortDescription: "An editable placeholder for a future Python project.",
    fullDescription:
      "This is a reserved slot for an upcoming project. Details will be added soon.",
    category: "Algorithms",
    technologies: ["Python"],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    status: "",
    starter: true,
  },
  {
    id: 15,
    title: "Starter Slot 15",
    shortDescription: "An editable placeholder for a future full-stack project.",
    fullDescription:
      "This is a reserved slot for an upcoming project. Details will be added soon.",
    category: "Full Stack",
    technologies: ["Node.js", "PostgreSQL"],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: false,
    status: "",
    starter: true,
  },
];

export default projects;
