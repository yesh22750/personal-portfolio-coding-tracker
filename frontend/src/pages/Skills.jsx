import SectionTitle from "../components/common/SectionTitle";
import SkillCard from "../components/skills/SkillCard";

const skillCategories = [
  {
    category: "Programming Languages",
    icon: "solar:code-square-bold",
    skills: [
      { name: "Java", icon: "logos:java" },
      { name: "JavaScript", icon: "logos:javascript" },
      { name: "HTML5", icon: "logos:html-5" },
      { name: "CSS3", icon: "logos:css-3" },
    ],
  },
  {
    category: "Frontend Development",
    icon: "solar:monitor-smartphone-bold",
    skills: [
      { name: "React.js", icon: "logos:react" },
      { name: "Tailwind CSS", icon: "logos:tailwindcss-icon" },
      { name: "Vite", icon: "logos:vitejs" },
      { name: "React Hooks" },
      { name: "React Router" },
      { name: "Responsive Design" },
    ],
  },
  {
    category: "Backend Development",
    icon: "solar:server-square-bold",
    skills: [
      { name: "Node.js", icon: "logos:nodejs-icon" },
      { name: "Express.js" },
      { name: "REST APIs" },
    ],
  },
  {
    category: "Database",
    icon: "solar:database-bold",
    skills: [
      { name: "MongoDB", icon: "logos:mongodb-icon" },
      { name: "Mongoose" },
      { name: "MySQL", icon: "logos:mysql" },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "solar:widget-5-bold",
    skills: [
      { name: "Git", icon: "logos:git-icon" },
      { name: "GitHub", icon: "logos:github-icon" },
      { name: "VS Code", icon: "logos:visual-studio-code" },
      { name: "Postman", icon: "logos:postman-icon" },
      { name: "Netlify", icon: "logos:netlify" },
      { name: "Vercel", icon: "logos:vercel-icon" },
      { name: "Render" },
    ],
  },
  {
    category: "Core Concepts",
    icon: "solar:lightbulb-bolt-bold",
    skills: [
      { name: "MERN Stack" },
      { name: "Full-Stack Development" },
      { name: "Object-Oriented Programming" },
      { name: "Data Structures & Algorithms" },
      { name: "API Integration" },
      { name: "Debugging & Testing" },
    ],
  },
];

export default function Skills() {
  return (
    <section className="section-pad">
      <div className="container-wide">
        <SectionTitle
          eyebrow="MY EXPERTISE"
          title="Technologies I work with"
          description="A collection of programming languages, technologies and tools I use to build modern web applications."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category) => (
            <SkillCard key={category.category} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}
