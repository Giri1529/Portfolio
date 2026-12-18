import { SOCIAL_LINKS } from "../../constants";
import { Icon } from "@/components/Icons";
import styles from "./Profiles.module.scss";

const Profiles = () => {
  return (
    <div className={styles.profile}>
      {SOCIAL_LINKS &&
        SOCIAL_LINKS.map(({ name, url, label }) => (
          <a
            href={url}
            key={url}
            className="link"
            rel="noreferrer"
            target="_blank"
            aria-label={label || name}
            title={label || name}
          >
            <Icon name={name} />
          </a>
        ))}
    </div>
  );
};

export default Profiles;
