/* =====================================================================
   EDUCATION & LEARNING
   ---------------------------------------------------------------------
   Entries are shown as a timeline, in the order written here.

   "type" controls the badge and icon. Use one of:
     "education"      – university, college, school
     "course"         – online or offline courses
     "certification"  – certificates
     "experience"     – internships or jobs (only add real ones!)

   Leave any field as "" to hide it.
   To add a new entry, copy one { ... } block and edit it.
   ===================================================================== */

const education = [
  {
    type: "education",
    title: "BSc in Computer Science and Engineering",
    organization: "University of Scholars",
    period: "", // e.g. "2023 – Present"  (add when you want it shown)
    details: "Batch 19, Section E",
    description:
      "Studying core computer science topics including programming, data structures, algorithms, and software development.",
  },
  {
    type: "course",
    title: "Frontend Development Course",
    organization: "Programming Hero",
    period: "2025 – Present",
    details: "",
    description:
      "Hands-on training in modern frontend development with HTML, CSS, JavaScript, React, and Tailwind CSS.",
  },

  // Example of a future certification (remove the // to use it):
  // {
  //   type: "certification",
  //   title: "Certificate Name",
  //   organization: "Issuing Organization",
  //   period: "2026",
  //   details: "",
  //   description: "What you learned.",
  // },
];

export default education;
