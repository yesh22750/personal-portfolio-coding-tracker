import { useEffect, useMemo, useState } from "react";

import usePortfolio from "../hooks/usePortfolio";

/* =========================================================
   TECHNOLOGY SOURCE LIBRARY
   Each entry contains a genuine code/configuration example.
========================================================= */

const technologyExamples = {
  /* PROGRAMMING LANGUAGES */

  Java: {
    symbol: "☕",
    description: "Java programming and object-oriented development.",
    language: "Java",
    code: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30, 40, 50};

        int total = Arrays.stream(numbers).sum();

        System.out.println("Total: " + total);
    }
}`,
  },

  JavaScript: {
    symbol: "JS",
    description: "Modern JavaScript, ES6+, async programming.",
    language: "JavaScript",
    code: `const fetchProjects = async () => {
  try {
    const response = await fetch("/api/projects");

    if (!response.ok) {
      throw new Error("Failed to fetch projects");
    }

    const data = await response.json();

    return data.projects;
  } catch (error) {
    console.error(error.message);
    return [];
  }
};

fetchProjects();`,
  },

  HTML5: {
    symbol: "5",
    description: "Semantic HTML and accessible web structures.",
    language: "HTML",
    code: `<main>
  <section class="hero">
    <header>
      <nav aria-label="Main navigation">
        <a href="/">Home</a>
        <a href="/projects">Projects</a>
        <a href="/contact">Contact</a>
      </nav>
    </header>

    <h1>Welcome to My Portfolio</h1>

    <p>
      Building modern digital experiences.
    </p>

    <a href="/projects">Explore Projects</a>
  </section>
</main>`,
  },

  CSS3: {
    symbol: "#",
    description: "Responsive layouts, animations and modern styling.",
    language: "CSS",
    code: `.card {
  display: flex;
  flex-direction: column;
  padding: 24px;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #eae5dc;
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
}

@media (max-width: 768px) {
  .card {
    padding: 16px;
  }
}`,
  },

  /* FRONTEND */

  "React.js": {
    symbol: "⚛",
    description: "Component-based frontend application development.",
    language: "JSX",
    code: `import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <h2>Counter</h2>

      <p>Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </section>
  );
}`,
  },

  "Tailwind CSS": {
    symbol: "TW",
    description: "Utility-first responsive interface development.",
    language: "JSX",
    code: `export default function ProjectCard({ project }) {
  return (
    <article className="
      rounded-2xl
      border border-stone-200
      bg-white
      p-6
      shadow-sm
      transition
      hover:-translate-y-1
      hover:shadow-lg
    ">
      <h2 className="text-xl font-bold text-stone-800">
        {project.title}
      </h2>

      <p className="mt-3 text-stone-600">
        {project.description}
      </p>

      <a
        href={project.url}
        className="mt-5 inline-block text-emerald-700"
      >
        View Project
      </a>
    </article>
  );
}`,
  },

  /* BACKEND */

  "Node.js": {
    symbol: "N",
    description: "Server-side JavaScript and asynchronous operations.",
    language: "JavaScript",
    code: `import http from "node:http";

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      status: "success",
      message: "Node.js server running",
    })
  );
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});`,
  },

  "Express.js": {
    symbol: "EX",
    description: "REST API development and backend middleware.",
    language: "JavaScript",
    code: `import express from "express";

const app = express();

app.use(express.json());

app.get("/api/projects", async (req, res) => {
  try {
    const projects = [
      { id: 1, name: "Portfolio" },
      { id: 2, name: "E-Commerce" },
    ];

    res.status(200).json({
      success: true,
      projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.listen(5000);`,
  },

  /* DATABASE */

  MongoDB: {
    symbol: "MDB",
    description: "NoSQL database design using MongoDB and Mongoose.",
    language: "JavaScript",
    code: `import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    technologies: [String],
  },
  {
    timestamps: true,
  }
);

const Project = mongoose.model(
  "Project",
  projectSchema
);

export default Project;`,
  },

  SQL: {
    symbol: "SQL",
    description: "Relational databases and structured queries.",
    language: "SQL",
    code: `SELECT
    id,
    name,
    email,
    created_at
FROM users
WHERE is_active = TRUE
ORDER BY created_at DESC;

-- Count active users
SELECT COUNT(*) AS total_users
FROM users
WHERE is_active = TRUE;`,
  },

  MySQL: {
    symbol: "MY",
    description: "Relational database management using MySQL.",
    language: "SQL",
    code: `CREATE TABLE projects (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO projects (title, description)
VALUES (
    'Portfolio Website',
    'Personal MERN portfolio application'
);

SELECT * FROM projects;`,
  },

  /* DEVELOPER TOOLS */

  Git: {
    symbol: "G",
    description: "Version control and collaborative development.",
    language: "Bash",
    code: `# Initialize repository
git init

# Stage changes
git add .

# Create commit
git commit -m "Initial project setup"

# Create feature branch
git checkout -b feature/new-feature

# Push changes
git push origin feature/new-feature`,
  },

  GitHub: {
    symbol: "GH",
    description: "Repository management and collaboration.",
    language: "Bash",
    code: `# Clone repository
git clone <repository-url>

# Navigate into project
cd my-project

# Create a branch
git checkout -b feature/dashboard

# Stage and commit
git add .
git commit -m "Add dashboard"

# Push branch
git push origin feature/dashboard`,
  },

  /* SYSTEM DESIGN */

  "System Design": {
    symbol: "SD",
    description: "Modular backend architecture and scalable API design.",
    language: "JavaScript",
    code: `// routes/projectRoutes.js

import { Router } from "express";
import {
  getProjects,
} from "../controllers/projectController.js";

const router = Router();

router.get("/", getProjects);

export default router;


// controllers/projectController.js

import ProjectService from "../services/projectService.js";

export async function getProjects(req, res) {
  try {
    const projects = await ProjectService.getAll();

    res.status(200).json({ projects });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}


// services/projectService.js

import Project from "../models/Project.js";

const ProjectService = {
  getAll: () => Project.find().lean(),
};

export default ProjectService;`,
  },

  /* CLOUD & DEVOPS */

  "Cloud & AWS Fundamentals": {
    symbol: "AWS",
    description: "AWS cloud storage integration using the AWS SDK.",
    language: "JavaScript",
    code: `import {
  S3Client,
  PutObjectCommand,
} from "@aws-sdk/client-s3";

import fs from "node:fs/promises";

const s3 = new S3Client({
  region: process.env.AWS_REGION,
});

async function uploadFile(filePath, fileName) {
  const file = await fs.readFile(filePath);

  const command = new PutObjectCommand({
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: fileName,
    Body: file,
  });

  const result = await s3.send(command);

  return result;
}

uploadFile("./document.pdf", "document.pdf")
  .then(console.log)
  .catch(console.error);`,
  },

  "Docker & Kubernetes Essentials": {
    symbol: "DK",
    description: "Docker containerization and Kubernetes deployment.",
    language: "Dockerfile + YAML",
    code: `# Dockerfile

FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production

EXPOSE 5000

USER node

CMD ["npm", "start"]


# k8s/deployment.yaml

apiVersion: apps/v1
kind: Deployment

metadata:
  name: portfolio-api

spec:
  replicas: 2

  selector:
    matchLabels:
      app: portfolio-api

  template:
    metadata:
      labels:
        app: portfolio-api

    spec:
      containers:
        - name: api
          image: portfolio-api:latest
          ports:
            - containerPort: 5000`,
  },

  "CI/CD & Deployment Workflow": {
    symbol: "CI",
    description: "Automated testing and builds using GitHub Actions.",
    language: "YAML",
    code: `# .github/workflows/ci.yml

name: Portfolio CI

on:
  push:
    branches: [main]

  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Build application
        run: npm run build`,
  },

  /* AI & GENERATIVE AI */

  "AI & Generative AI Fundamentals": {
    symbol: "AI",
    description: "Building generative AI applications using Gemini.",
    language: "JavaScript",
    code: `import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function generateResponse(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
}

const result = await generateResponse(
  "Explain REST API architecture."
);

console.log(result);`,
  },

  "LLM Concepts & Prompt Engineering": {
    symbol: "LLM",
    description: "Structured prompting and LLM response generation.",
    language: "JavaScript",
    code: `import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function reviewCode(sourceCode) {
  const prompt = [
    "You are an experienced code reviewer.",
    "Review the following JavaScript code.",
    "Evaluate readability and performance.",
    "Identify possible bugs.",
    "Suggest improvements.",
    "",
    "SOURCE CODE:",
    sourceCode,
  ].join("\\n");

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
}

export default reviewCode;`,
  },

  /* RAG */

  "RAG Fundamentals": {
    symbol: "RAG",
    description: "Document retrieval, embeddings and grounded AI generation.",
    language: "JavaScript",
    code: `import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Retrieve relevant documents from MongoDB
async function retrieveDocuments(question, collection) {
  const embedding = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: question,
  });

  const queryVector = embedding.embeddings[0].values;

  return collection.aggregate([
    {
      $vectorSearch: {
        index: "vector_index",
        path: "embedding",
        queryVector,
        numCandidates: 100,
        limit: 5,
      },
    },
  ]).toArray();
}

// Generate an answer using retrieved context
async function answerQuestion(question, collection) {
  const documents = await retrieveDocuments(
    question,
    collection
  );

  const context = documents
    .map((document) => document.text)
    .join("\\n");

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      "Answer using the provided context.",
      "Context:",
      context,
      "Question:",
      question,
    ].join("\\n"),
  });

  return response.text;
}

export default answerQuestion;`,
  },

  /* VECTOR DATABASE */

  "Vector Databases": {
    symbol: "VDB",
    description: "MongoDB Atlas Vector Search and semantic retrieval.",
    language: "JavaScript",
    code: `import { MongoClient } from "mongodb";

const client = new MongoClient(
  process.env.MONGODB_URI
);

async function searchSimilarDocuments(queryVector) {
  await client.connect();

  try {
    const collection = client
      .db("knowledge_base")
      .collection("documents");

    const results = await collection.aggregate([
      {
        $vectorSearch: {
          index: "vector_index",
          path: "embedding",
          queryVector,
          numCandidates: 100,
          limit: 5,
        },
      },
      {
        $project: {
          text: 1,
          score: {
            $meta: "vectorSearchScore",
          },
        },
      },
    ]).toArray();

    return results;
  } finally {
    await client.close();
  }
}

export default searchSimilarDocuments;`,
  },
};

/* =========================================================
   SYNTAX HIGHLIGHTING
========================================================= */

function highlightCode(code) {
  const tokenPattern =
    /(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:const|let|var|function|return|if|else|try|catch|async|await|new|import|from|export|default|class|public|static|void|int|for|while|true|false|null|throw|extends|def|SELECT|FROM|WHERE|INSERT|INTO|VALUES|CREATE|TABLE|ORDER|BY|DESC|AND|OR|NOT|PRIMARY|KEY|AUTO_INCREMENT|TIMESTAMP|ON|AS|JOIN|GROUP|LIMIT|apiVersion|kind|metadata|spec|replicas|selector|template|containers|image|ports|containerPort|steps|jobs|runs-on|uses|with|run|name)\b|\b\d+(?:\.\d+)?\b)/g;

  const parts = [];
  let lastIndex = 0;
  let match;
  let index = 0;

  while ((match = tokenPattern.exec(code)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span key={`plain-${index++}`}>
          {code.slice(lastIndex, match.index)}
        </span>,
      );
    }

    const token = match[0];

    let className = "code-keyword";

    if (
      token.startsWith("//") ||
      token.startsWith("#") ||
      token.startsWith("/*")
    ) {
      className = "code-comment";
    } else if (
      token.startsWith('"') ||
      token.startsWith("'") ||
      token.startsWith("`")
    ) {
      className = "code-string";
    } else if (/^\d/.test(token)) {
      className = "code-number";
    }

    parts.push(
      <span className={className} key={`token-${index++}`}>
        {token}
      </span>,
    );

    lastIndex = tokenPattern.lastIndex;
  }

  if (lastIndex < code.length) {
    parts.push(<span key={`plain-${index}`}>{code.slice(lastIndex)}</span>);
  }

  return parts;
}

/* =========================================================
   MAIN SKILLS SECTION
========================================================= */

export default function SkillsSection() {
  const { skills = [], skillsLoading } = usePortfolio();

  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [copied, setCopied] = useState(false);

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(skills.map((skill) => skill.category).filter(Boolean)),
    ];
  }, [skills]);

  const visibleSkills = useMemo(() => {
    return skills
      .filter((skill) => {
        return activeCategory === "All" || skill.category === activeCategory;
      })
      .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
  }, [skills, activeCategory]);

  /* Close modal with Escape */

  useEffect(() => {
    if (!selectedSkill) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedSkill(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedSkill]);

  /* Reset copied status */

  useEffect(() => {
    if (!selectedSkill) {
      setCopied(false);
    }
  }, [selectedSkill]);

  /* Open technology source */

  function openSkill(skill) {
    const example = technologyExamples[skill.name];

    if (!example) return;

    setCopied(false);

    setSelectedSkill({
      ...skill,
      ...example,
    });
  }

  /* Copy source */

  async function copyCode() {
    if (!selectedSkill) return;

    try {
      await navigator.clipboard.writeText(selectedSkill.code);

      setCopied(true);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  }

  /* ===================================================== */

  return (
    <section id="skills" className="section-pad">
      <div className="container-wide">
        {/* SECTION HEADER */}

        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
            My Toolkit
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[#382F2A] md:text-4xl">
            Technologies I work with
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[#77716B]">
            A collection of technologies, frameworks, development tools and
            engineering concepts used to build modern digital experiences.
            Explore real source code and implementation examples by selecting a
            technology.
          </p>
        </div>

        {/* CATEGORY FILTERS */}

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                activeCategory === category
                  ? "border-emerald-700 bg-emerald-700 text-white"
                  : "border-[#EAE5DC] bg-white text-[#625A52] hover:border-emerald-600 hover:text-emerald-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* LOADING */}

        {skillsLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="h-36 animate-pulse rounded-2xl border border-[#EAE5DC] bg-white"
              />
            ))}
          </div>
        ) : visibleSkills.length === 0 ? (
          /* EMPTY STATE */

          <div className="rounded-2xl border border-dashed border-[#D9D0C3] bg-white p-10 text-center">
            <h3 className="font-semibold text-[#382F2A]">No skills found</h3>

            <p className="mt-2 text-sm text-[#77716B]">
              Add skills through your admin dashboard.
            </p>
          </div>
        ) : (
          /* TECHNOLOGY CARDS */

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {visibleSkills.map((skill) => {
              const example = technologyExamples[skill.name];

              return (
                <button
                  key={skill._id || skill.name}
                  type="button"
                  onClick={() => openSkill(skill)}
                  disabled={!example}
                  className="group rounded-2xl border border-[#EAE5DC] bg-white p-5 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
                  aria-label={
                    example
                      ? `View ${skill.name} source code`
                      : `${skill.name} source code is not available`
                  }
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EDE5] text-sm font-bold text-emerald-800 transition group-hover:bg-emerald-700 group-hover:text-white">
                    {example?.symbol || "✦"}
                  </div>

                  <h3 className="font-semibold text-[#382F2A]">{skill.name}</h3>

                  <p className="mt-2 text-xs text-[#8A8178]">
                    {skill.category}
                  </p>

                  <div className="mt-4 flex items-center justify-between text-xs font-medium text-emerald-700">
                    <span>{example ? "View source code" : "Coming soon"}</span>

                    <span aria-hidden="true">↗</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* =================================================
          SOURCE CODE MODAL
      ================================================= */}

      {selectedSkill && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#382F2A]/45 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedSkill(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="skill-modal-title"
            className="code-modal w-full max-w-3xl overflow-hidden rounded-2xl border border-[#EAE5DC] bg-[#FAF9F6] shadow-2xl"
          >
            {/* MODAL HEADER */}

            <div className="flex items-center justify-between gap-4 border-b border-[#EAE5DC] px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
                  {selectedSkill.category}
                </p>

                <h3
                  id="skill-modal-title"
                  className="mt-1 text-xl font-bold text-[#382F2A]"
                >
                  {selectedSkill.name}
                </h3>

                <p className="mt-1 text-sm text-[#77716B]">
                  {selectedSkill.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EAE5DC] bg-white text-xl text-[#625A52] transition hover:bg-[#F1EDE5]"
                aria-label="Close source preview"
              >
                ×
              </button>
            </div>

            {/* CODE TOOLBAR */}

            <div className="flex items-center justify-between border-b border-[#EAE5DC] px-5 py-3">
              <span className="text-xs font-semibold text-[#77716B]">
                {selectedSkill.language}
              </span>

              <button
                type="button"
                onClick={copyCode}
                className="rounded-lg border border-[#D9D0C3] bg-white px-3 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-[#F1EDE5]"
              >
                {copied ? "Copied ✓" : "Copy source"}
              </button>
            </div>

            {/* SOURCE CODE */}

            <pre className="max-h-[55vh] overflow-auto bg-[#F5F1EA] p-5 text-sm leading-7 text-[#514940]">
              <code>{highlightCode(selectedSkill.code)}</code>
            </pre>

            {/* MODAL FOOTER */}

            <div className="border-t border-[#EAE5DC] px-5 py-3 text-xs text-[#8A8178]">
              Source code example · {selectedSkill.language}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
