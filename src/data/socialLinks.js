/* =====================================================================
   SOCIAL & CODING PROFILE LINKS
   ---------------------------------------------------------------------
   Paste your full profile URL between the quotes.

   Leave a URL as "" if you don't have it yet:
   - In the hero and footer, that link is simply hidden.
   - In the Competitive Programming section, it shows "Link coming soon".

   Examples of the URL format (replace YOUR_USERNAME):
     LeetCode:   https://leetcode.com/u/YOUR_USERNAME/
     Codeforces: https://codeforces.com/profile/YOUR_USERNAME
     Beecrowd:   https://judge.beecrowd.com/en/profile/YOUR_USER_ID
   ===================================================================== */

const socialLinks = {
  github: {
    label: "GitHub",
    url: "https://github.com/SHRobin123",
    username: "SHRobin123",
  },
  linkedin: {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/sabbir-hossain-robin-606522335/",
  },
};

// Coding platforms shown in the Competitive Programming section.
// "description" is shown on each platform card — keep it general unless you
// want to add verified details yourself.
export const codingProfiles = [
  {
    id: "leetcode",
    label: "LeetCode",
    url: "", // ← paste your LeetCode profile URL here
    description: "Interview-style data structures and algorithms problems.",
  },
  {
    id: "codeforces",
    label: "Codeforces",
    url: "", // ← paste your Codeforces profile URL here
    description: "Timed contests and algorithmic problem sets.",
  },
  {
    id: "beecrowd",
    label: "Beecrowd",
    url: "", // ← paste your Beecrowd profile URL here
    description: "Classic programming exercises across many categories.",
  },
];

export default socialLinks;
