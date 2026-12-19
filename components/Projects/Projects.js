import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { findMenuRef, PROJECTS } from "../../constants";
import ProjectPreview from "./ProjectPreview";
import ProjectModal from "./ProjectModal";
import styles from "./Projects.module.scss";

const TOTAL = PROJECTS.length;
const SCROLL_PER_PROJECT = 80; // % of viewport height of scroll per project

const Heading = () => (
  <div className="flex flex-col">
    <p className="uppercase tracking-widest text-gray-light-1">PROJECTS</p>
    <h1 className="text-5xl xl:text-6xl mt-2 font-medium text-gradient w-fit">
      My Projects
    </h1>
    <h2 className="text-xl xl:text-[1.65rem] font-medium md:max-w-lg max-w-sm mt-2">
      Backend platforms, model fine-tuning and applied AI projects.
    </h2>
  </div>
);

const Projects = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const fillRef = useRef(null);
  const glowRef = useRef(null);
  const lastIndexRef = useRef(0);
  const prevActiveRef = useRef(0);

  const [active, setActive] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openProject = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 200);
  };

  // Scroll-driven pin: desktop widths with motion allowed only.
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const section = sectionRef.current;
        const panels = gsap.utils.toArray("[data-panel]", section);

        gsap.set(panels, { clipPath: "inset(0% 0% 100% 0%)", zIndex: 1 });
        gsap.set(panels[0], { clipPath: "inset(0% 0% 0% 0%)", zIndex: 2 });

        // Entrance: the stage rises and the glow fades in as the section arrives.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              end: "top top",
              scrub: 0.6,
            },
          })
          .fromTo(
            stageRef.current,
            { opacity: 0, y: 90, scale: 0.94 },
            { opacity: 1, y: 0, scale: 1 }
          )
          .fromTo(glowRef.current, { opacity: 0 }, { opacity: 1 }, "<");

        // Pinned phase: progress picks the active project and drives the exit fade.
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * TOTAL * (SCROLL_PER_PROJECT / 100)}`,
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true,
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (fillRef.current) {
              fillRef.current.style.transform = `scaleY(${p})`;
            }
            const idx = Math.min(TOTAL - 1, Math.floor(p * TOTAL));
            if (idx !== lastIndexRef.current) {
              lastIndexRef.current = idx;
              setActive(idx);
            }
            // Exit: ease back and dim slightly over the last 8% of the pin,
            // then the section scrolls away normally with content still visible.
            const exit = Math.max(0, (p - 0.92) / 0.08);
            gsap.set(stageRef.current, {
              opacity: 1 - 0.45 * exit,
              scale: 1 - 0.05 * exit,
            });
          },
        });
      }
    );

    return () => mm.revert();
  }, []);

  // Swap the preview panel with a clip-path wipe when the active project changes.
  useEffect(() => {
    const prev = prevActiveRef.current;
    if (prev === active) return;
    prevActiveRef.current = active;

    const panels = gsap.utils.toArray("[data-panel]", sectionRef.current);
    if (!panels.length || !panels[0].style.clipPath) return; // stack layout

    const down = active > prev;
    const next = panels[active];

    gsap.killTweensOf(panels);
    panels.forEach((el, i) => {
      if (i !== active && i !== prev) {
        gsap.set(el, { clipPath: "inset(0% 0% 100% 0%)", zIndex: 1 });
      }
    });
    gsap.set(panels[prev], { zIndex: 1, clipPath: "inset(0% 0% 0% 0%)" });

    gsap.fromTo(
      next,
      {
        clipPath: down ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
        zIndex: 2,
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.9,
        ease: "power4.inOut",
        onComplete: () =>
          gsap.set(panels[prev], { clipPath: "inset(0% 0% 100% 0%)" }),
      }
    );
    gsap.fromTo(
      next.querySelector("[data-inner]"),
      { scale: 1.12 },
      { scale: 1, duration: 1.3, ease: "power3.out" }
    );
    gsap.fromTo(
      next.querySelectorAll("[data-reveal]"),
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.07,
        delay: 0.35,
        ease: "power3.out",
      }
    );
  }, [active]);

  // Stack layout (mobile, tablet): reveal cards as they enter the viewport.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.utils
          .toArray("[data-stack-card]", sectionRef.current)
          .forEach((card) => {
            gsap.from(card, {
              y: 60,
              opacity: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: card, start: "top 88%", once: true },
            });
          });
      }
    );
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={findMenuRef("projects").ref}
      className="w-full relative select-none section-container"
    >
      <div ref={glowRef} className={styles.glow} aria-hidden="true" />

      {/* Desktop: pinned spotlight */}
      <div
        ref={stageRef}
        className="hidden lg:flex motion-reduce:lg:hidden h-screen items-center gap-12 xl:gap-20"
      >
        <div className="w-5/12 flex flex-col">
          <Heading />
          <div className={`${styles.list} mt-10`}>
            <div className={styles.track} aria-hidden="true">
              <div ref={fillRef} className={styles.fill} />
            </div>
            <ol>
              {PROJECTS.map((project, index) => (
                <li key={project.name}>
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    aria-current={index === active ? "true" : undefined}
                    className={`${styles.row} ${
                      index === active ? styles.rowActive : ""
                    }`}
                  >
                    <span className={styles.rowNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className={styles.rowName}>{project.name}</span>
                      <span className={styles.rowSub}>
                        {project.subtitle || project.description}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-6 font-mono text-xs tracking-widest text-gray-light-4">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(TOTAL).padStart(2, "0")} &middot; SCROLL
          </p>
        </div>

        <div
          className="w-7/12 relative"
          style={{ height: "min(36rem, 70vh)" }}
        >
          {PROJECTS.map((project, index) => (
            <div
              key={project.name}
              data-panel
              className="absolute inset-0"
              aria-hidden={index === active ? undefined : "true"}
            >
              <div data-inner className="w-full h-full">
                <ProjectPreview
                  project={project}
                  index={index}
                  onOpen={() => openProject(project)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile, tablet, reduced motion: vertical stack */}
      <div className="flex flex-col lg:hidden motion-reduce:lg:flex py-16">
        <Heading />
        <div className="mt-10 flex flex-col gap-8">
          {PROJECTS.map((project, index) => (
            <div
              key={project.name}
              data-stack-card
              className="h-[30rem] sm:h-[32rem]"
            >
              <ProjectPreview
                project={project}
                index={index}
                onOpen={() => openProject(project)}
              />
            </div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </section>
  );
};

export default Projects;
