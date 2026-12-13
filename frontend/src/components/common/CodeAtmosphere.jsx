import { useEffect, useState } from "react";

const scenes = [
  {
    language: "JAVA",
    code: [
      "public class Portfolio {",
      "  public static void main(String[] args) {",
      '    System.out.println("Building the future");',
      "    developer.create();",
      "  }",
      "}",
    ],
  },
  {
    language: "JAVASCRIPT",
    code: [
      "const developer = {",
      '  name: "Yeshwanth A",',
      "  skills: ['Java', 'React', 'Node.js'],",
      "  build: async () => {",
      "    return await createProject();",
      "  }",
      "};",
    ],
  },
  {
    language: "REACT",
    code: [
      "function Portfolio() {",
      "  const [projects, setProjects] = useState([]);",
      "  useEffect(() => {",
      "    loadProjects().then(setProjects);",
      "  }, []);",
      "  return <ProjectGrid projects={projects} />;",
      "}",
    ],
  },
  {
    language: "NODE.JS",
    code: [
      "import express from 'express';",
      "const app = express();",
      "app.use(express.json());",
      "app.get('/api/projects', async (req, res) => {",
      "  const projects = await Project.find();",
      "  res.json({ projects });",
      "});",
    ],
  },
  {
    language: "MONGODB",
    code: [
      "const projects = await db.collection('projects');",
      "const results = await projects.find({",
      "  featured: true,",
      "}).sort({ sortOrder: 1 }).toArray();",
      "return results;",
    ],
  },
];

export default function CodeAtmosphere() {
  const [sceneIndex, setSceneIndex] = useState(
    () => Math.floor(Math.random() * scenes.length)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setSceneIndex((current) => {
        let next = Math.floor(Math.random() * scenes.length);
        if (next === current) next = (next + 1) % scenes.length;
        return next;
      });
    }, 5500);

    return () => clearInterval(timer);
  }, []);

  const scene = scenes[sceneIndex];

  return (
    <div className="code-atmosphere" aria-hidden="true">
      <div className="code-atmosphere-glow" />

      <div className="code-atmosphere-panel">
        <div className="code-atmosphere-top">
          <div className="code-window-dots">
            <i /><i /><i />
          </div>
          <span>{scene.language}</span>
          <span className="code-live-indicator">LIVE CODE</span>
        </div>

        <div className="code-atmosphere-content">
          {scene.code.map((line, index) => (
            <div className="code-atmosphere-line" key={`${sceneIndex}-${index}`}>
              <span className="code-line-number">{index + 1}</span>
              <code>{line}</code>
            </div>
          ))}
        </div>
      </div>

      <div className="code-floating-label code-label-one">
        &lt;Building /&gt;
      </div>
      <div className="code-floating-label code-label-two">
        {"{ creativity: true }"}
      </div>
    </div>
  );
}
