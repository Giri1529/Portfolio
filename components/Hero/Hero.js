import { useState, useEffect, useRef, useLayoutEffect } from "react";
import Typed from "typed.js";
import gsap from "gsap";
import Button from "../Button/Button";
import Profiles from "../Profiles/Profiles";
import { InteractiveRobotSpline } from "../ui/interactive-3d-robot";
import styles from "./Hero.module.scss";
import { findMenuRef, TYPED_STRINGS } from "../../constants";

const options = {
  strings: TYPED_STRINGS,
  typeSpeed: 50,
  startDelay: 1500,
  backSpeed: 50,
  backDelay: 8000,
  loop: true,
};

const Hero = () => {
  const [lottie, setLottie] = useState(null);
  const [isClient, setIsClient] = useState(false);

  const sectionRef = useRef(null);
  const typedElementRef = useRef(null);
  const lottieRef = useRef(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "none" } })
        .to(sectionRef.current, { opacity: 1, duration: 2 })
        .from(
          sectionRef.current.querySelectorAll(".staggered-reveal"),
          { opacity: 0, duration: 0.5, stagger: 0.5 },
          "<"
        );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const typed = new Typed(typedElementRef.current, options);

    return () => typed.destroy();
  }, [typedElementRef]);

  // Spline robot scene URL
  const ROBOT_SCENE_URL = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";

  return (
    <section
      ref={sectionRef}
      id={findMenuRef("home").ref}
      className="w-full flex md:items-center py-8 2xl:container mx-auto xl:px-20 md:px-12 px-4 min-h-screen relative mb-24"
      style={{ opacity: 0 }}
    >
      <style global jsx>
        {`
          .typed-cursor {
            font-size: 1.5rem;
          }
          @media (min-width: 1280px) {
            .typed-cursor {
              font-size: 2rem;
            }
          }
        `}
      </style>
      <div className="flex flex-col pt-40 md:pt-0 select-none relative z-10 w-full lg:max-w-[58%]">
        <h5
          className={`${styles.intro} font-mono font-medium text-indigo-light staggered-reveal`}
        >
          Hi, my name is
        </h5>
        <h1 className={`${styles.heroName} text-white text-6xl font-semibold`}>
          <span className={`relative ${styles.emphasize} staggered-reveal`}>
            Giridhar
          </span>
          <span className="staggered-reveal"> K</span>
        </h1>
        <p className="min-h-[6rem] md:min-h-[7.5rem] xl:min-h-[9.25rem]">
          <span
            ref={typedElementRef}
            className="staggered-reveal text-xl md:text-2xl xl:text-3xl text-gray-light-3 font-mono leading-relaxed break-words"
          />
        </p>
        <div className="staggered-reveal">
          <Profiles />
        </div>
        <div className="staggered-reveal pt-4">
          <Button href={`#${findMenuRef("contact").ref}`} classes="link" type="primary">
            Let&apos;s Talk
          </Button>
        </div>
      </div>
      <div
        className="absolute invisible w-4/12 bottom-1.5 lg:visible lg:right-12 2xl:right-16 h-screen flex items-center justify-center"
        ref={lottieRef}
      >
        {isClient && (
          <InteractiveRobotSpline
            scene={ROBOT_SCENE_URL}
            className="w-full h-full"
          />
        )}
      </div>
    </section>
  );
};

export default Hero;
