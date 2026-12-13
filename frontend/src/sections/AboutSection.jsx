import SectionTitle from "../components/common/SectionTitle";
import { Icon } from "@iconify/react";
import { CODEKATA_STATS } from "../utils/constants";

export default function AboutSection() {
  const highlights = [
    {
      number: "01 / BUILD",
      title: "Full-stack development",
      description:
        "Building responsive web applications with React, Node.js, Express and MongoDB.",
      icon: "solar:code-square-linear",
    },
    {
      number: "02 / SOLVE",
      title: "Problem solving",
      description:
        "Strengthening Java programming and DSA skills through consistent practice.",
      icon: "solar:brain-linear",
    },
    {
      number: "03 / EXPLORE",
      title: "AI-powered projects",
      description:
        "Exploring AI, RAG architectures, embeddings and intelligent document applications.",
      icon: "solar:atom-linear",
    },
    {
      number: "04 / IMPROVE",
      title: "Continuous learning",
      description:
        "Learning new technologies, refining existing projects and improving through practice.",
      icon: "solar:graph-up-linear",
    },
  ];

  return (
    <section id="about" className="section-pad bg-white">
      <div className="container-wide">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* About introduction */}
          <div>
            <SectionTitle
              eyebrow="A LITTLE ABOUT ME"
              title="Curiosity turns into craft."
            />

            <p className="text-sm leading-8 text-[#817970]">
              I'm a developer passionate about building meaningful digital
              experiences and understanding how technology works behind the
              scenes. My interests include full-stack web development, Java
              programming, data structures and algorithms, and AI-powered
              applications.
            </p>

            <p className="text-sm leading-8 text-[#817970] mt-4">
              I enjoy turning ideas into working products, solving programming
              challenges and exploring technologies that make applications more
              useful. Every project gives me an opportunity to learn something
              new and become a better developer.
            </p>

            <p className="text-sm leading-8 text-[#817970] mt-4">
              My portfolio brings together my projects, technical experiments
              and learning journey — reflecting my commitment to continuous
              improvement.
            </p>

            {/* CodeKata achievement */}
            <div className="mt-8 p-5 rounded-2xl border border-[#e8e5d9] bg-[#f8f6ef]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#176b49]/10 flex items-center justify-center">
                  <Icon
                    icon="solar:cup-star-bold"
                    className="text-2xl text-[#176b49]"
                  />
                </div>

                <div>
                  <p className="eyebrow">DSA ACHIEVEMENT</p>

                  <h3 className="font-bold text-[#302f29] mt-1">
                    {CODEKATA_STATS.completed} Problems Solved
                  </h3>
                </div>
              </div>

              <p className="text-xs leading-6 text-[#817970] mt-3">
                Completed {CODEKATA_STATS.completed} out of{" "}
                {CODEKATA_STATS.total} numbered entries in my{" "}
                {CODEKATA_STATS.platform} report, building consistency and
                strengthening problem-solving skills.
              </p>

              <div className="mt-4">
                <div className="flex justify-between text-xs muted mb-2">
                  <span>Completion progress</span>
                  <span>{CODEKATA_STATS.completionRate}%</span>
                </div>

                <div className="h-2.5 rounded-full bg-[#e5eee7] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${CODEKATA_STATS.completionRate}%`,
                      background: "linear-gradient(90deg, #176b49, #65a982)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Developer highlights */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.number}
                className={`card p-6 transition-all duration-300 hover:-translate-y-1 ${
                  index % 2 === 1 ? "mt-10" : ""
                }`}
              >
                <div className="flex justify-between items-center">
                  <p className="eyebrow">{item.number}</p>

                  <Icon icon={item.icon} className="text-2xl text-[#176b49]" />
                </div>

                <h3 className="display font-extrabold text-xl md:text-2xl mt-5">
                  {item.title}
                </h3>

                <p className="text-xs muted leading-6 mt-3">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
