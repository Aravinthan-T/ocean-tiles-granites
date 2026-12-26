let processRevealCleanup;

function initProcessReveal() {
  processRevealCleanup?.();
  processRevealCleanup = undefined;

  const section = document.querySelector(".process-section");
  const sectionTag = section?.querySelector(".section-tag");
  const heading = section?.querySelector("h2");
  const steps = [...(section?.querySelectorAll(".step") ?? [])];
  const gsap = window.gsap;
  const scrollTrigger = window.ScrollTrigger;

  if (
    !section ||
    !sectionTag ||
    !heading ||
    !steps.length ||
    !gsap?.matchMedia ||
    !gsap.context ||
    !gsap.timeline ||
    !scrollTrigger
  ) {
    return;
  }

  const motion = gsap.matchMedia();
  motion.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      small: "(max-width: 767px)",
    },
    ({ conditions }) => {
      if (!conditions.motion) return undefined;

      const context = gsap.context(() => {
        const smallScreen = conditions.small;
        const timeline = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        });

        timeline.from(sectionTag, {
          opacity: 0,
          y: 8,
          duration: smallScreen ? 0.3 : 0.38,
          clearProps: "opacity,transform",
        });
        timeline.from(heading, {
          opacity: 0,
          y: smallScreen ? 10 : 14,
          duration: smallScreen ? 0.38 : 0.48,
          clearProps: "opacity,transform",
        });
        timeline.from(steps, {
          opacity: 0,
          y: smallScreen ? 8 : 12,
          scale: 0.985,
          duration: smallScreen ? 0.32 : 0.4,
          stagger: smallScreen ? 0.07 : 0.1,
          clearProps: "opacity,transform",
        });
      }, section);

      scrollTrigger.refresh();
      return () => context.revert();
    },
  );

  processRevealCleanup = () => motion.revert();
}
