import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import { CODEKATA_STATS } from "../utils/constants";

export default function HeroSection() {
  return (
    <section className="container-wide pt-7 md:pt-10 pb-12">
      <div className="hero-panel px-6 py-10 md:px-12 md:py-14 relative overflow-hidden">
        <div className="hero-orb one" />
        <div className="hero-orb two" />

        <div className="relative grid lg:grid-cols-[1.12fr_.88fr] gap-10 items-center">
          <div className="fade-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/75 border border-white px-3 py-2 text-xs font-bold text-[#8b6840] mb-6">
              <Icon icon="solar:hand-stars-bold-duotone" width="17" />
              Hello, I'm
            </div>

            <h1 className="display text-[48px] sm:text-6xl md:text-[68px] leading-[1.02] font-extrabold tracking-tight">
              Yeshwanth <span className="text-[#16866A]">A</span>
            </h1>

            <h2 className="display text-xl md:text-[25px] font-bold mt-4 text-[#373a32]">
              Full Stack Developer &amp; AI Enthusiast
            </h2>

            <p className="text-[#77736b] text-sm md:text-[15px] leading-7 max-w-[520px] mt-5">
              I build modern web applications and AI-powered solutions using
              technologies like React, Node.js, MongoDB and Java. Passionate
              about problem-solving, I continuously explore, learn and turn
              ideas into meaningful digital experiences.
            </p>

            <div className="flex flex-wrap gap-3 mt-7">
              <Link to="/projects" className="btn-primary">
                View My Projects
                <Icon icon="solar:arrow-right-linear" width="18" />
              </Link>

              <Link to="/resume" className="btn-secondary">
                <Icon icon="solar:download-linear" width="17" />
                Download Resume
              </Link>
            </div>

            <div className="grid grid-cols-3 max-w-[460px] gap-3 mt-9">
              <div className="rounded-2xl bg-white/80 border border-white px-3 py-4">
                <div className="flex items-center gap-1">
                  <Icon
                    icon="solar:check-circle-bold"
                    className="text-[#16866A]"
                    width="15"
                  />
                  <p className="font-extrabold text-xl text-[#2d3932]">
                    {CODEKATA_STATS.completed}
                  </p>
                </div>
                <p className="text-[10px] text-[#888176] mt-1">
                  Problems solved
                </p>
              </div>

              <div className="rounded-2xl bg-white/80 border border-white px-3 py-4">
                <div className="flex items-center gap-1">
                  <Icon
                    icon="solar:code-square-bold"
                    className="text-[#16866A]"
                    width="15"
                  />
                  <p className="font-extrabold text-xl text-[#2d3932]">
                    {CODEKATA_STATS.language}
                  </p>
                </div>
                <p className="text-[10px] text-[#888176] mt-1">DSA practice</p>
              </div>

              <div className="rounded-2xl bg-white/80 border border-white px-3 py-4">
                <div className="flex items-center gap-1">
                  <Icon
                    icon="solar:layers-bold"
                    className="text-[#16866A]"
                    width="15"
                  />
                  <p className="font-extrabold text-xl text-[#2d3932]">MERN</p>
                </div>
                <p className="text-[10px] text-[#888176] mt-1">
                  Stack development
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-7 text-[#77736b]">
              <a
                aria-label="GitHub"
                href="https://github.com/yesh22750"
                target="_blank"
                rel="noreferrer"
                className="social-dot"
              >
                <Icon icon="mdi:github" width="19" />
              </a>

              <a
                aria-label="LinkedIn"
                href="https://linkedin.com/in/yeshwanth-a-4112b8306"
                target="_blank"
                rel="noreferrer"
                className="social-dot"
              >
                <Icon icon="mdi:linkedin" width="19" />
              </a>

              <a
                aria-label="Email"
                href="mailto:yeshwanthy348@gmail.com"
                className="social-dot"
              >
                <Icon icon="solar:letter-bold-duotone" width="19" />
              </a>

              <span className="text-[11px] ml-1">
                Dream · Code · Build · Grow
              </span>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="hero-portrait">
              <img
                src="/images/profile/yeshwanth-portfolio-portrait.png"
                alt="Yeshwanth A portfolio portrait"
                className="hero-portrait-image"
              />

              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/85 backdrop-blur px-4 py-3 text-center">
                <p className="display text-xl font-extrabold text-[#29352f]">
                  Yeshwanth A
                </p>
                <p className="text-[10px] tracking-[.18em] text-[#817970] mt-1">
                  DEVELOPER · CREATOR
                </p>
              </div>
            </div>

            <div className="absolute -left-2 bottom-12 rounded-2xl bg-white shadow-lg border border-[#eee7dc] px-4 py-3 hidden sm:flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-[#eaf4ef] text-[#16866A] grid place-items-center">
                <Icon icon="solar:code-square-bold-duotone" width="21" />
              </span>
              <div>
                <p className="text-xs font-bold">Always learning</p>
                <p className="text-[10px] text-[#888176]">
                  One problem at a time
                </p>
              </div>
            </div>

            <div className="absolute -right-2 top-8 rounded-2xl bg-white shadow-lg border border-[#eee7dc] px-4 py-3 hidden sm:block">
              <p className="text-[9px] tracking-widest text-[#16866A] font-bold">
                CURRENT FOCUS
              </p>
              <p className="text-xs font-bold mt-1">
                Full-stack &amp; AI development
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
