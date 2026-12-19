import Image from "next/image";
import { PROJECT_IMAGES } from "./images";
import ProjectDiagram from "./ProjectDiagram";
import styles from "./Projects.module.scss";

const ProjectPreview = ({ project, index, onOpen }) => {
  const {
    name,
    subtitle,
    imageKey,
    visualKey,
    description,
    gradient,
    isFeatured,
    features = [],
    tech = [],
  } = project;
  const image = PROJECT_IMAGES[imageKey];

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`Open ${name} details`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className={`link ${styles.preview} ${styles.interactive} ${
        isFeatured ? styles.featured : ""
      }`}
      style={{
        background: `linear-gradient(135deg, ${gradient[0]} 0%, ${gradient[1]} 100%)`,
      }}
    >
      {image && (
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          placeholder="blur"
          className="object-cover opacity-50 -z-10"
        />
      )}
      {visualKey && <ProjectDiagram kind={visualKey} />}
      <div className={styles.shade} />
      <span className={styles.bigNumber} aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      {isFeatured && (
        <div className={styles.ribbon}>
          <span>1st Place</span>
        </div>
      )}

      <div className="relative flex flex-col justify-end h-full p-6 sm:p-8 lg:p-10">
        {subtitle && (
          <p
            data-reveal
            className={`text-[0.7rem] sm:text-xs uppercase tracking-[0.2em] font-semibold mb-2 ${
              isFeatured ? "text-yellow-300" : "text-indigo-light"
            }`}
          >
            {subtitle}
          </p>
        )}
        <h3
          data-reveal
          className="font-bold text-3xl sm:text-4xl text-white mb-2"
        >
          {name}
        </h3>
        <p
          data-reveal
          className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl"
        >
          {description}
        </p>

        {features.length > 0 && (
          <ul
            data-reveal
            className="hidden sm:block mt-4 space-y-1.5 text-sm text-white/75 max-w-xl"
          >
            {features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex gap-2">
                <span className="text-indigo-light">&#9656;</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div data-reveal className="mt-5 flex flex-wrap gap-2">
          {tech.slice(0, 5).map((item) => (
            <span key={item} className={styles.chip}>
              {item}
            </span>
          ))}
        </div>
      </div>
      <span className={styles.cue} aria-hidden="true">
        &rarr;
      </span>
    </article>
  );
};

export default ProjectPreview;
