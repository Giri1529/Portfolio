/* eslint-disable @next/next/no-img-element */
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { findMenuRef, SKILL_GROUPS } from "../../constants";

const ICON_LABELS = {
  sklearn: "Scikit-learn",
  huggingface: "Hugging Face",
  postgresql: "PostgreSQL",
  fastapi: "FastAPI",
  javascript: "JavaScript",
  gitlab: "GitLab",
  github: "GitHub",
  numpy: "NumPy",
  pytorch: "PyTorch",
  langchain: "LangChain",
  sql: "SQL",
  python: "Python",
  azure: "Azure",
  docker: "Docker",
  git: "Git",
  pandas: "Pandas",
};

const SkillGroup = ({ group }) => (
  <div className="staggered-reveal">
    <h3 className="uppercase tracking-widest text-gray-light-2 font-medium text-base mb-4">
      {group.title}
    </h3>
    {group.icons?.length > 0 && (
      <div className="flex flex-wrap items-center gap-6 transform-gpu">
        {group.icons.map((skill) => (
          <Image
            key={skill}
            src={`/skills/${skill}.svg`}
            alt={ICON_LABELS[skill] || skill}
            title={ICON_LABELS[skill] || skill}
            width={50}
            height={50}
          />
        ))}
      </div>
    )}
    {group.chips?.length > 0 && (
      <ul
        className={`flex flex-wrap gap-2 ${group.icons?.length ? "mt-5" : ""}`}
      >
        {group.chips.map((chip) => (
          <li
            key={chip}
            className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-sm text-white/90 transition-colors duration-300 hover:border-indigo-light hover:bg-white/10"
          >
            {chip}
          </li>
        ))}
      </ul>
    )}
  </div>
);

const Skills = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap
        .timeline({ defaults: { ease: "none" } })
        .from(
          sectionRef.current.querySelectorAll(".staggered-reveal"),
          { opacity: 0, duration: 0.5, stagger: 0.5 },
          "<"
        );

      ScrollTrigger.create({
        trigger: sectionRef.current.querySelector(".skills-wrapper"),
        start: "100px bottom",
        end: "center center",
        scrub: 0,
        animation: tl,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={findMenuRef("skills").ref}
      className="w-full relative select-none mt-44"
    >
      <div className="section-container py-16 flex flex-col justify-center">
        <img
          src="/right-pattern.svg"
          alt=""
          className="absolute hidden right-0 bottom-2/4 w-2/12 max-w-xs md:block"
          loading="lazy"
          height={700}
          width={320}
        />
        <div className="flex flex-col skills-wrapper">
          <div className="flex flex-col">
            <p className="uppercase tracking-widest text-gray-light-1 staggered-reveal">
              SKILLS
            </p>
            <h1 className="text-6xl mt-2 font-medium text-gradient w-fit staggered-reveal">
              My Skills
            </h1>
            <h2 className="text-[1.65rem] font-medium md:max-w-lg w-full mt-2 staggered-reveal">
              I build FastAPI backends and LLM applications, from model
              fine-tuning to cloud deployment.{" "}
            </h2>
          </div>
          <div className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <SkillGroup key={group.title} group={group} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
