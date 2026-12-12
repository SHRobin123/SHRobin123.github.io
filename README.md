# Sabbir Hossain Robin — Portfolio

A personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **Lucide icons**.
It runs entirely in the browser: no backend, database, or paid service is needed.

All of your content lives in **`src/data/`**. You can update the whole website
by editing those files, without touching any React components.

| What you want to change                                | File                        |
| ------------------------------------------------------ | --------------------------- |
| Name, titles, About text, email, phone, location, CV   | `src/data/profile.js`       |
| Projects (add, edit, remove)                           | `src/data/projects.js`      |
| Skills                                                 | `src/data/skills.js`        |
| Education, courses, certificates                       | `src/data/education.js`     |
| GitHub, LinkedIn, LeetCode, Codeforces, Beecrowd links | `src/data/socialLinks.js`   |

> **Tip:** while `npm run dev` is running, every time you save a file the
> browser updates automatically.

---

## 0. One-time setup: make `npm` available in your terminal

Node.js was installed into your home folder at `~/.local/node` (no admin rights needed).
To make the `node` and `npm` commands work in every new terminal, run this **once**:

```bash
echo 'export PATH="$HOME/.local/node/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
node -v    # should print v24.x
```

Then close and reopen the VS Code terminal.

## 1. How to start the website

In the VS Code terminal (**Terminal → New Terminal**), inside the `Website` folder:

```bash
npm install     # only needed the first time, or after deleting node_modules
npm run dev
```

Open **http://localhost:5173/** in your browser. Press `Ctrl + C` in the terminal to stop it.

## 2. How to add your real profile picture

1. Choose a clear, square photo (around 800 × 800 pixels is ideal).
2. Rename it to **`profile.jpg`**.
3. Put it in **`public/images/`**, so the path is `public/images/profile.jpg`.

That's it. Until the file exists, a clean "SR" monogram is shown instead.
To use a different file name or a `.png`, change `profileImage` in `src/data/profile.js`.
To hide the second copy of the photo in the About section, set `showPhotoInAbout: false`.

## 3. How to replace project descriptions

Open `src/data/projects.js`. Each project is a block like this:

```js
{
  id: 1,
  title: "TechWave",
  shortDescription: "One sentence shown on the card.",
  fullDescription: "Longer text shown in the details window.",
  category: "Frontend",
  technologies: ["React", "Tailwind CSS"],
  image: "/images/projects/techwave.png",
  liveUrl: "https://techwave.example.com",
  githubUrl: "https://github.com/SHRobin123/techwave",
  featured: true,
  status: "Completed",
},
```

Edit the text between the quotes and save.

- `category` becomes a filter button automatically (e.g. "Frontend", "React", "Full Stack").
- `featured: true` highlights the card and moves it to the front.
- `status` can be `"Completed"`, `"In Progress"`, `"Planned"`, or `""` to hide it.

**Starter slots:** projects 7–15 are placeholders marked `starter: true`. They show a
"Starter slot" label on the site. When you replace one with a real project, set
`starter: false`. To hide all remaining starter slots at once, set
`export const showStarterProjects = false;` at the top of the file.

## 4. How to add a sixteenth (or fiftieth) project

1. In `src/data/projects.js`, copy a whole `{ ... },` block.
2. Paste it just before the final `];`.
3. Change `id` to a new number (e.g. `16`) and edit the other values.

The gallery shows the first 9 cards plus a **"Show all projects"** button, so it stays
tidy no matter how many projects you add.

## 5. How to add project screenshots

1. Take a screenshot of your project (landscape, around 1280 × 800 is ideal; 16:10 fits best).
2. Save it in **`public/images/projects/`**, e.g. `public/images/projects/techwave.png`.
3. Set the project's `image` to `"/images/projects/techwave.png"`.

Note the path starts with `/images/...`, not `public/images/...`.
If an image is missing or misspelled, a neat "Screenshot coming soon" placeholder is shown.
Screenshots under ~300 KB keep the site fast (compress them with https://squoosh.app).

The six projects you listed already point to these file names, so dropping images with these
exact names into `public/images/projects/` works without editing anything:
`techwave.png`, `github-issues-tracker.png`, `digitools.png`, `keenkeeper.png`, `suncart.png`, `docappoint.png`.

## 6. How to change live website links

Set `liveUrl` on the project, including `https://`:

```js
liveUrl: "https://your-project.netlify.app",
```

If `liveUrl` is `""`, the card shows "Demo coming soon" instead of a broken button.

## 7. How to change GitHub repository links

Set `githubUrl` on the project:

```js
githubUrl: "https://github.com/SHRobin123/your-repo-name",
```

Projects with a `githubUrl` also appear automatically under **"Selected repositories"**
in the GitHub section (featured first, up to 6).
Your GitHub and LinkedIn profile links are in `src/data/socialLinks.js`.

## 8. How to add or remove skills

Open `src/data/skills.js`.

- **Add:** put `{ name: "Docker" },` into a category's `skills` list.
- **Remove:** delete that skill's line.
- **Optional level:** `{ name: "React", level: "Intermediate" }`. A level is shown only if you write one.

## 9. How to add your final CV (PDF)

1. Name your CV **`resume.pdf`**.
2. Put it directly in the **`public/`** folder, so the path is `public/resume.pdf`.

All "Download CV" buttons appear automatically. Until the file exists, they show
"CV Coming Soon". The downloaded file name is set by `resumeDownloadName` in `src/data/profile.js`.

## 10. How to change your contact information

In `src/data/profile.js`:

```js
email: "your.real.email@example.com",
phone: "",          // optional, leave "" to hide
location: "Dhaka, Bangladesh",
```

**About the contact form:** this website has no server, so it cannot send emails by itself.
Once you set `email`, the form checks the visitor's input and then opens **their own email app**
with the message filled in and addressed to you. It tells them clearly to press Send there.
While `email` is empty, the form is disabled and points visitors to LinkedIn.

Coding profile links (LeetCode, Codeforces, Beecrowd) are in `src/data/socialLinks.js`.
Until you add them, the Competitive Programming section shows "Profile link coming soon".

## 11. How to create a production build

```bash
npm run build     # creates an optimised website in the dist/ folder
npm run preview   # optional: test the built site at http://localhost:4173/
```

## 12. How to deploy the website (free)

**Option A: Netlify Drop (easiest, no account setup needed to try)**

1. Run `npm run build`.
2. Go to https://app.netlify.com/drop.
3. Drag the **`dist`** folder onto the page. You'll get a live URL.

**Option B: Vercel or Netlify connected to GitHub (auto-updates)**

1. Push this folder to a new GitHub repository.
2. On https://vercel.com or https://netlify.com, choose **"Import project"** and pick the repository.
3. Use these settings: build command `npm run build`, output directory `dist`.
4. Every time you push changes to GitHub, the site updates automatically.

After deploying, you can add your site address and a preview image to the Open Graph
tags in `index.html` (see the commented lines there).

---

## Project structure

```
Website/
├── public/                 Files served as-is
│   ├── favicon.svg
│   ├── images/
│   │   ├── profile.jpg     ← add your photo here
│   │   └── projects/       ← add project screenshots here
│   └── resume.pdf          ← add your CV here
├── src/
│   ├── data/               ← ALL your editable content
│   ├── components/         Page sections (Navbar, Hero, Projects, …)
│   │   └── ui/             Small reusable pieces (buttons, icons, …)
│   ├── hooks/              Small helpers (scroll spy, file check)
│   ├── App.jsx             Puts the sections together in order
│   ├── main.jsx            Starts the React app
│   └── index.css           Colours, fonts, and global styles
├── original-starter/       Your previous index.html and style.css (kept as a backup)
├── index.html              Page title, description, and SEO tags
├── package.json            Scripts and dependencies
└── vite.config.js
```

To change the site's colours or fonts, edit the `@theme` block at the top of `src/index.css`.
