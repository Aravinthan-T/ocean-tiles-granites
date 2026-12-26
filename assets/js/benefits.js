let benefitsRevealCleanup;

function initBenefitsReveal() {
  benefitsRevealCleanup?.();
  benefitsRevealCleanup = undefined;

  const section = document.querySelector(".benefits-section");
  const heading = section?.querySelector(".section-header");
  const cards = [...(section?.querySelectorAll(".benefit-card") ?? [])];
  const cardColumns = cards.map((card) => card.parentElement).filter(Boolean);
  const gsap = window.gsap;
  const scrollTrigger = window.ScrollTrigger;

  if (
    !section ||
    !heading ||
    !cardColumns.length ||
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

        timeline.from(heading, {
          opacity: 0,
          y: smallScreen ? 10 : 14,
          duration: smallScreen ? 0.38 : 0.5,
          clearProps: "opacity,transform",
        });
        timeline.from(
          cardColumns,
          {
            opacity: 0,
            y: smallScreen ? 8 : 12,
            duration: smallScreen ? 0.36 : 0.45,
            stagger: smallScreen ? 0.07 : 0.1,
            clearProps: "opacity,transform",
          },
        );
      }, section);

      scrollTrigger.refresh();
      return () => context.revert();
    },
  );

  benefitsRevealCleanup = () => motion.revert();
}
