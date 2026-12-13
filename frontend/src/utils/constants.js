export const NAV_ITEMS = [
  {
    label: "Overview",
    to: "/dashboard",
    icon: "solar:widget-5-bold-duotone",
  },
  {
    label: "DSA Tracker",
    to: "/dashboard/coding",
    icon: "solar:code-square-bold-duotone",
  },
  {
    label: "GitHub",
    to: "/dashboard/github",
    icon: "mdi:github",
  },
  {
    label: "Projects",
    to: "/dashboard/projects",
    icon: "solar:folder-with-files-bold-duotone",
  },
  {
    label: "Skills",
    to: "/dashboard/skills",
    icon: "solar:stars-bold-duotone",
  },
  {
    label: "Education",
    to: "/dashboard/education",
    icon: "solar:book-bookmark-bold-duotone",
  },
  {
    label: "Experience",
    to: "/dashboard/experience",
    icon: "solar:case-minimalistic-bold-duotone",
  },
  {
    label: "Achievements",
    to: "/dashboard/achievements",
    icon: "solar:medal-star-bold-duotone",
  },
  {
    label: "Profile settings",
    to: "/dashboard/settings",
    icon: "solar:user-circle-bold-duotone",
  },
];

// CodeKata report statistics
export const CODEKATA_STATS = {
  completed: 252,
  total: 258,
  highestProblemNumber: 263,
  completionRate: 97.7,
  platform: "CodeKata",
  language: "Java",
};

// Initial DSA problems
// These are examples for an empty/demo state, not imported CodeKata records.
export const DEMO_PROBLEMS = [
  {
    _id: "p1",
    title: "Two Sum",
    platform: "LeetCode",
    topic: "Arrays",
    difficulty: "Easy",
    status: "Solved",
    solvedAt: new Date().toISOString(),
    problemUrl: "https://leetcode.com/problems/two-sum/",
  },
  {
    _id: "p2",
    title: "Valid Parentheses",
    platform: "LeetCode",
    topic: "Stack",
    difficulty: "Easy",
    status: "Solved",
    solvedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    _id: "p3",
    title: "Longest Substring Without Repeating Characters",
    platform: "LeetCode",
    topic: "Sliding Window",
    difficulty: "Medium",
    status: "Solved",
    solvedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
];

// Portfolio projects
export const SAMPLE_PROJECTS = [
  {
    _id: "a1",
    title: "DocuMind AI",
    description:
      "An AI-powered document Q&A application using retrieval-augmented generation to answer questions from uploaded documents.",
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Pinecone",
      "Gemini",
      "Groq",
      "RAG",
    ],
    category: "AI & Full Stack",
    liveUrl: "#",
    repoUrl: "#",
    featured: true,
  },
  {
    _id: "a2",
    title: "Personal Portfolio & Coding Tracker",
    description:
      "A personal developer portfolio with project management, skills, GitHub information and DSA progress tracking.",
    techStack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
    ],
    category: "Full Stack",
    liveUrl: "#",
    repoUrl: "#",
    featured: true,
  },
  {
    _id: "a3",
    title: "Mellora Market",
    description:
      "A MERN-based e-commerce application with product management, shopping experiences and order tracking.",
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    category: "E-Commerce",
    liveUrl: "#",
    repoUrl: "#",
    featured: true,
  },
];