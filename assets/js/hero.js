let heroSliderCleanup;

function initHeroSlider() {
  heroSliderCleanup?.();
  heroSliderCleanup = undefined;

  const slider = document.querySelector(".hero-slider");
  const section = slider?.closest(".hero-section");
  const slides = slider ? [...slider.querySelectorAll(".hero-slide")] : [];
  const indicators = slider ? [...slider.querySelectorAll(".hero-indicator")] : [];
  const autoplayToggle = slider?.querySelector(".hero-autoplay-toggle");

  if (!slider || !section || !slides.length) {
    console.warn("initHeroSlider: hero slider or slides not found");
    return;
  }

  const gsap = window.gsap;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const interval = 5500;
  let currentSlide = slides.findIndex((slide) =>
    slide.classList.contains("active"),
  );
  let autoplayTimer;
  let transitionTimer;
  let transitionTimeline;
  let outgoingSlide = -1;
  let entrancePlayed = false;
  let slideRequestId = 0;
  let manuallyPaused = false;
  let pointerOver = false;
  let focusWithin = false;
  let focusResumeOverride = false;

  if (currentSlide < 0) currentSlide = 0;

  slides.forEach((slide, index) => {
    slide.setAttribute("aria-hidden", String(index !== currentSlide));
  });

  if (gsap?.timeline) {
    slider.classList.add("hero-slider--gsap");

    slides.forEach((slide, index) => {
      gsap.set(slide, { opacity: index === currentSlide ? 1 : 0 });
      const image = slide.querySelector("img");
      if (image) gsap.set(image, { scale: 1.04 });
    });

    if (gsap.matchMedia) {
      const motion = gsap.matchMedia();
      motion.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          small: "(max-width: 768px)",
        },
        ({ conditions }) => {
          if (!conditions.motion || entrancePlayed) return undefined;
          entrancePlayed = true;

          const context = gsap.context(() => {
            const activeSlide = slides[currentSlide];
            const activeImage = activeSlide.querySelector("img");
            const content = [
              section.querySelector(".hero-tag"),
              section.querySelector(".hero-content h1"),
              section.querySelector(".hero-content p"),
              section.querySelector(".hero-btn"),
            ].filter(Boolean);
            const smallScreen = conditions.small;
            const timeline = gsap.timeline({
              defaults: { ease: "power3.out" },
            });

            if (activeImage) {
              timeline.fromTo(
                activeImage,
                { scale: smallScreen ? 1.06 : 1.1 },
                {
                  scale: 1.04,
                  duration: smallScreen ? 1 : 1.7,
                  ease: "power2.out",
                },
                0,
              );
            }

            if (content.length) {
              gsap.set(content, {
                opacity: 0,
                y: smallScreen ? 10 : 18,
              });

              content.forEach((element, index) => {
                timeline.to(
                  element,
                  {
                    opacity: 1,
                    y: 0,
                    duration: 0.72,
                    clearProps: "transform",
                  },
                  0.18 + index * 0.14,
                );
              });
            }
          }, section);

          return () => context.revert();
        },
      );

      const cleanupMotion = () => motion.revert();
      heroSliderCleanup = cleanupMotion;
    }
  }

  function clearAutoplay() {
    if (autoplayTimer) {
      window.clearInterval(autoplayTimer);
      autoplayTimer = undefined;
    }
  }

  function clearTransitionTimer() {
    if (transitionTimer) {
      window.clearTimeout(transitionTimer);
      transitionTimer = undefined;
    }
  }

  function finishTransition() {
    clearTransitionTimer();
    if (outgoingSlide >= 0) {
      const outgoing = slides[outgoingSlide];
      outgoing.classList.remove("is-transitioning-out");
      if (gsap?.set) gsap.set(outgoing, { clearProps: "opacity" });
      const image = outgoing.querySelector("img");
      if (image && gsap?.set) gsap.set(image, { scale: 1.04 });
    }
    transitionTimeline = undefined;
    outgoingSlide = -1;
  }

  function settleTransition() {
    clearTransitionTimer();
    if (transitionTimeline) {
      transitionTimeline.kill();
      transitionTimeline = undefined;
    }

    slides.forEach((slide, index) => {
      slide.classList.remove("is-transitioning-out");
      slide.classList.toggle("active", index === currentSlide);
      slide.setAttribute("aria-hidden", String(index !== currentSlide));
      if (gsap?.set) {
        gsap.set(slide, {
          opacity: index === currentSlide ? 1 : 0,
        });
        const image = slide.querySelector("img");
        if (image) gsap.set(image, { scale: 1.04 });
      }
    });

    updateIndicators();
    outgoingSlide = -1;
  }

  function updateIndicators() {
    indicators.forEach((indicator, index) => {
      const active = index === currentSlide;
      indicator.classList.toggle("active", active);
      indicator.setAttribute("aria-pressed", String(active));
    });
  }

  function startAutoplay() {
    clearAutoplay();
    updateAutoplayControl();
    const autoplayBlocked =
      slides.length < 2 ||
      reducedMotion.matches ||
      document.hidden ||
      manuallyPaused ||
      pointerOver ||
      (focusWithin && !focusResumeOverride);
    slider.classList.toggle("is-autoplay-paused", autoplayBlocked);

    if (autoplayBlocked) {
      return;
    }

    autoplayTimer = window.setInterval(() => {
      goToSlide((currentSlide + 1) % slides.length);
    }, interval);
  }

  function updateAutoplayControl() {
    if (!autoplayToggle) return;

    const disabledByMotion = reducedMotion.matches;
    autoplayToggle.disabled = disabledByMotion;
    autoplayToggle.setAttribute(
      "aria-label",
      disabledByMotion
        ? "Automatic slide changes are disabled by your motion preference"
        : manuallyPaused
          ? "Resume automatic slide changes"
          : "Pause automatic slide changes",
    );
    autoplayToggle.setAttribute("aria-pressed", String(manuallyPaused));

    const icon = autoplayToggle.querySelector("i");
    icon?.classList.toggle("bi-play-fill", manuallyPaused);
    icon?.classList.toggle("bi-pause-fill", !manuallyPaused);
  }

  function onAutoplayToggle() {
    manuallyPaused = !manuallyPaused;
    focusResumeOverride = focusWithin && !manuallyPaused;
    startAutoplay();
  }

  function onPointerEnter() {
    pointerOver = true;
    clearAutoplay();
  }

  function onPointerLeave() {
    pointerOver = false;
    startAutoplay();
  }

  function onFocusIn() {
    focusWithin = true;
    focusResumeOverride = false;
    clearAutoplay();
  }

  function onFocusOut(event) {
    focusWithin = Boolean(
      event.relatedTarget && slider.contains(event.relatedTarget),
    );
    if (!focusWithin) focusResumeOverride = false;
    startAutoplay();
  }

  function onVisibilityChange() {
    startAutoplay();
  }

  function loadHeroImage(image) {
    image.loading = "eager";

    const imageReady = image.complete
      ? image.naturalWidth > 0
        ? Promise.resolve()
        : Promise.reject(new Error("Image is complete but has no image data"))
      : new Promise((resolve, reject) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener(
            "error",
            () => reject(new Error("Image request failed")),
            { once: true },
          );
        });

    return imageReady.then(() =>
      typeof image.decode === "function" ? image.decode() : undefined,
    );
  }

  async function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;

    const requestId = ++slideRequestId;
    if (outgoingSlide >= 0) settleTransition();
    if (index === currentSlide) {
      startAutoplay();
      return;
    }

    clearAutoplay();
    const nextImage = slides[index].querySelector("img");
    if (nextImage) {
      try {
        await loadHeroImage(nextImage);
      } catch (error) {
        if (requestId === slideRequestId) {
          console.error(
            "initHeroSlider: failed to load hero slide image",
            nextImage.currentSrc || nextImage.src,
            error,
          );
          startAutoplay();
        }
        return;
      }

      if (requestId !== slideRequestId) return;
    }

    const previousIndex = currentSlide;
    const previousSlide = slides[previousIndex];
    const nextSlide = slides[index];
    const previousImage = previousSlide.querySelector("img");
    currentSlide = index;
    outgoingSlide = previousIndex;

    previousSlide.classList.remove("active");
    previousSlide.classList.add("is-transitioning-out");
    previousSlide.setAttribute("aria-hidden", "true");
    nextSlide.classList.add("active");
    nextSlide.setAttribute("aria-hidden", "false");
    updateIndicators();

    if (reducedMotion.matches) {
      settleTransition();
      startAutoplay();
      return;
    }

    if (gsap?.timeline) {
      const smallScreen = window.matchMedia("(max-width: 768px)").matches;
      gsap.set(nextSlide, { opacity: 0 });
      gsap.set(previousSlide, { opacity: 1 });
      if (nextImage) {
        gsap.set(nextImage, { scale: smallScreen ? 1.06 : 1.08 });
      }

      transitionTimeline = gsap.timeline({
        onComplete: finishTransition,
      });
      transitionTimeline
        .to(
          nextSlide,
          { opacity: 1, duration: 0.9, ease: "power2.inOut" },
          0,
        )
        .to(
          previousSlide,
          { opacity: 0, duration: 0.9, ease: "power2.inOut" },
          0,
        );

      if (nextImage) {
        transitionTimeline.to(
          nextImage,
          {
            scale: 1.04,
            duration: smallScreen ? 0.9 : 1.25,
            ease: "power2.out",
          },
          0,
        );
      }
      if (previousImage) {
        transitionTimeline.to(
          previousImage,
          { scale: 1.04, duration: 0.9, ease: "power2.out" },
          0,
        );
      }
    } else {
      transitionTimer = window.setTimeout(finishTransition, 950);
    }

    startAutoplay();
  }

  function onIndicatorClick(event) {
    const index = indicators.indexOf(event.currentTarget);
    goToSlide(index);
  }

  function onIndicatorKeydown(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    const index = indicators.indexOf(event.currentTarget);
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + slides.length) % slides.length;
    goToSlide(nextIndex);
    indicators[nextIndex]?.focus();
  }

  function onMotionPreferenceChange() {
    if (reducedMotion.matches && outgoingSlide >= 0) settleTransition();
    updateAutoplayControl();
    startAutoplay();
  }

  autoplayToggle?.addEventListener("click", onAutoplayToggle);
  slider.addEventListener("pointerenter", onPointerEnter);
  slider.addEventListener("pointerleave", onPointerLeave);
  slider.addEventListener("focusin", onFocusIn);
  slider.addEventListener("focusout", onFocusOut);
  document.addEventListener("visibilitychange", onVisibilityChange);
  indicators.forEach((indicator) => {
    indicator.addEventListener("click", onIndicatorClick);
    indicator.addEventListener("keydown", onIndicatorKeydown);
  });
  reducedMotion.addEventListener("change", onMotionPreferenceChange);
  startAutoplay();

  const cleanupMotion = heroSliderCleanup;
  heroSliderCleanup = () => {
    slideRequestId += 1;
    clearAutoplay();
    settleTransition();
    cleanupMotion?.();
    if (gsap?.set) {
      slides.forEach((slide) => {
        gsap.set(slide, { clearProps: "opacity" });
        const image = slide.querySelector("img");
        if (image) gsap.set(image, { clearProps: "transform" });
      });
    }
    reducedMotion.removeEventListener("change", onMotionPreferenceChange);
    autoplayToggle?.removeEventListener("click", onAutoplayToggle);
    slider.removeEventListener("pointerenter", onPointerEnter);
    slider.removeEventListener("pointerleave", onPointerLeave);
    slider.removeEventListener("focusin", onFocusIn);
    slider.removeEventListener("focusout", onFocusOut);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    indicators.forEach((indicator) => {
      indicator.removeEventListener("click", onIndicatorClick);
      indicator.removeEventListener("keydown", onIndicatorKeydown);
    });
    slider.classList.remove("hero-slider--gsap");
  };
}
