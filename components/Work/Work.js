import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useReducedMotion,
} from "framer-motion";
import { Howl } from "howler";
import { cn } from "utils/cn";
import { findMenuRef, EXPERIENCE } from "../../constants";

const clickSound = new Howl({ src: ["/sounds/mouse-click.mp3"] });

const Timeline = ({ company }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });

  return (
    <div ref={ref} className="relative mt-10 md:mt-14">
      <p className="text-gray-light-3 max-w-2xl text-lg md:pl-12">
        {company.summary}
      </p>

      <div className="relative mt-10 md:pl-12">
        {/* rail */}
        <div
          className="absolute left-[5px] top-2 bottom-2 w-px bg-white/10 hidden md:block"
          aria-hidden="true"
        >
          <motion.div
            className="h-full w-full origin-top bg-gradient-to-b from-indigo-light to-indigo-dark shadow-[0_0_12px_#7000ff]"
            style={{ scaleY: reduce ? 1 : scrollYProgress }}
          />
        </div>

        <ol className="flex flex-col gap-8">
          {company.roles.map((role) => (
            <motion.li
              key={role.role}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative"
            >
              <span
                className="absolute -left-12 top-3 hidden md:block h-[11px] w-[11px] rounded-full bg-indigo-light shadow-[0_0_14px_#9f55ff]"
                aria-hidden="true"
              />
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm transition-colors duration-500 hover:border-white/25 hover:bg-white/[0.05]">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-2xl md:text-3xl font-semibold text-white">
                    {role.role}
                  </h3>
                  <p className="font-mono text-sm tracking-wide text-indigo-light">
                    {role.dates}
                  </p>
                </div>
                <p className="mt-1 text-sm text-gray-light-4">
                  {company.title} &middot; {company.location}
                </p>

                <ul className="mt-5 space-y-3 text-base md:text-lg text-gray-light-2 max-w-3xl">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="text-indigo-light mt-[0.15rem]">
                        &#9656;
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {role.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-white/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
};

const Work = () => {
  const [activeId, setActiveId] = useState(EXPERIENCE[0].value);
  const active = EXPERIENCE.find((c) => c.value === activeId);

  const select = (value) => {
    if (value === activeId) return;
    setActiveId(value);
    clickSound.play();
  };

  return (
    <section
      id={findMenuRef("work").ref}
      className="w-full relative select-none xs:mt-40 sm:mt-72 mb-96"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/left-pattern.svg"
        className="absolute hidden left-0 -top-1/4 w-1/12 max-w-xs md:block"
        loading="lazy"
        height={700}
        width={320}
        alt=""
      />
      <div className="section-container py-16 flex flex-col justify-center">
        <div className="flex flex-col">
          <p className="uppercase tracking-widest text-gray-light-1">WORK</p>
          <h1 className="text-6xl mt-2 font-medium text-gradient w-fit">
            Experience
          </h1>
          <h2 className="text-[1.65rem] font-medium md:max-w-lg w-full mt-2">
            A quick recap of where I&apos;ve worked.
          </h2>

          <div
            role="tablist"
            aria-label="Companies"
            className="mt-10 flex flex-wrap gap-2"
          >
            {EXPERIENCE.map((company) => (
              <button
                key={company.value}
                type="button"
                role="tab"
                aria-selected={company.value === activeId}
                onClick={() => select(company.value)}
                className={cn(
                  "link relative rounded-full px-4 py-1.5 text-white transition-colors",
                  company.value !== activeId && "hover:text-gray-light-3"
                )}
              >
                {company.value === activeId && (
                  <motion.span
                    layoutId="experience-tab"
                    transition={{ type: "spring", bounce: 0.3, duration: 0.7 }}
                    className="absolute inset-0 rounded-full bg-gray-dark-2"
                  />
                )}
                <span className="relative">{company.title}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.value}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              <Timeline company={active} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Work;
