/* =====================================================================
   PROFILE — your personal information
   ---------------------------------------------------------------------
   Edit the text between the quotes. You do NOT need to touch any React
   component to update this information.

   Empty quotes ("") mean "not provided yet". The website automatically
   hides or shows a "coming soon" state for empty values, so nothing
   broken is ever shown to visitors.
   ===================================================================== */

const profile = {
  // Your full name (used in the hero, footer, and page title)
  name: "Sabbir Hossain Robin",

  // Short name used as the logo in the navigation bar
  logoText: "SH Robin",

  // Your professional title (shown under your name in several places)
  title: "Frontend Developer | Competitive Programmer | CSE Student",

  // Large headline in the hero section
  headline: "Frontend Developer & Competitive Programmer",

  // Paragraph under the headline in the hero section
  heroDescription:
    "I build responsive web experiences, solve challenging programming problems, and turn ideas into practical digital products.",

  // The achievement shown in the hero and competitive programming sections
  achievement: {
    value: "1,000+",
    label: "Programming Problems Solved",
  },

  // One or two sentences used in the footer
  shortIntro:
    "Computer Science and Engineering student building modern web applications and sharpening problem-solving skills through competitive programming.",

  // "About Me" paragraphs. Add, remove, or rewrite paragraphs freely.
  about: [
    "I'm a Computer Science and Engineering student at the University of Scholars, where I'm building a solid foundation in programming, data structures, algorithms, and software design.",
    "Frontend development is where I enjoy spending most of my time. I like turning ideas into responsive, accessible interfaces with HTML, CSS, JavaScript, React, and Tailwind CSS, and I'm currently strengthening those skills through Programming Hero's Frontend Development Course.",
    "Alongside web development, competitive programming has been a big part of my journey. I've solved more than 1,000 problems across LeetCode, Codeforces, and Beecrowd, which has taught me to break problems down, think about efficiency, and write code I can reason about.",
    "I learn by building. Each project helps me practise real-world skills, from structuring components to integrating REST APIs, and I'm continually exploring new areas such as Next.js, backend engineering, and artificial intelligence. My long-term goal is to grow into an excellent software engineer and contribute to a leading international technology company.",
  ],

  // Set to false if you don't want your photo repeated in the About section
  showPhotoInAbout: true,

  // Short highlight cards shown in the About section
  // (icon names: see the list in src/data/skills.js)
  highlights: [
    { icon: "GraduationCap", title: "CSE Student", text: "University of Scholars" },
    { icon: "Code2", title: "1,000+ Problems", text: "LeetCode, Codeforces & Beecrowd" },
    { icon: "Layout", title: "Frontend Focus", text: "React & Tailwind CSS" },
    { icon: "Sprout", title: "Always Learning", text: "Next.js, backend & AI" },
  ],

  // Competitive Programming section
  // (Platform links are in src/data/socialLinks.js)
  competitiveProgramming: {
    summary:
      "Competitive programming is where I sharpen how I think. Working through problems across LeetCode, Codeforces, and Beecrowd has taught me to analyse constraints, choose the right data structures, and write solutions that are both correct and efficient.",
    languages: ["C", "C++", "Python", "Java"],
    strengths: [
      { icon: "Brain", title: "Logical thinking", text: "Breaking complex problems into small, solvable steps." },
      { icon: "Puzzle", title: "Algorithm design", text: "Choosing and adapting the right approach for each problem." },
      { icon: "Layers", title: "Data structures", text: "Knowing when to reach for arrays, maps, stacks, trees, or graphs." },
      { icon: "Lightbulb", title: "Problem solving", text: "Staying persistent and testing ideas against edge cases." },
      { icon: "Zap", title: "Code efficiency", text: "Reasoning about time and memory complexity before writing code." },
    ],
  },

  // ---------------------------------------------------------------
  // PROFILE PICTURE
  // Put your photo at:  public/images/profile.jpg
  // (Square photos around 800×800 pixels look best.)
  // If the file is missing, a clean "SR" monogram is shown instead.
  // ---------------------------------------------------------------
  profileImage: "/images/profile.jpg",

  // ---------------------------------------------------------------
  // CV / RESUME
  // Put your CV PDF at:  public/resume.pdf
  // The "Download CV" buttons appear automatically once the file exists.
  // Until then, a "CV Coming Soon" state is shown.
  // ---------------------------------------------------------------
  resumePath: "/resume.pdf",

  // File name used when visitors download your CV
  resumeDownloadName: "Sabbir-Hossain-Robin-CV.pdf",

  // ---------------------------------------------------------------
  // CONTACT DETAILS — PLACEHOLDERS
  // Fill these in when you are ready. Leave as "" to hide them.
  // Example: email: "your.name@example.com",
  // ---------------------------------------------------------------
  email: "", // e.g. "robin@example.com"
  phone: "", // e.g. "+880 1XXX-XXXXXX"  (optional — many people leave this empty)
  location: "", // e.g. "Dhaka, Bangladesh"

  // Short line shown in the Contact section
  availability:
    "Open to internships, junior frontend roles, and collaborative projects.",
};

export default profile;
