function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  const indicators = document.querySelectorAll(".hero-indicator");

  if (!slides.length) {
    console.warn("initHeroSlider: no .hero-slide elements found");
    return;
  }

  let currentSlide = [...slides].findIndex((slide) =>
    slide.classList.contains("active"),
  );
  if (currentSlide < 0) currentSlide = 0;

  const INTERVAL = 2800;
  let timer = null;

  function goToSlide(index) {
    currentSlide = index;
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentSlide);
    });
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle("active", i === currentSlide);
      indicator.setAttribute("aria-pressed", String(i === currentSlide));
    });

    const nextImg = slides[currentSlide].querySelector("img");
    if (nextImg) {
      nextImg.style.transition = "none";
      nextImg.style.transform = "scale(1.08)";
      void nextImg.offsetWidth; // force reflow so the transition resets cleanly
      nextImg.style.transition = "";
    }

    slides[currentSlide].classList.add("active");
    indicators[currentSlide]?.classList.add("active");
  }

  function showNextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function startAutoplay() {
    if (timer) clearInterval(timer);
    timer = setInterval(showNextSlide, INTERVAL);
  }

  indicators.forEach((ind, i) => {
    ind.addEventListener("click", () => {
      goToSlide(i);
      startAutoplay();
    });

    ind.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (i + direction + slides.length) % slides.length;
      goToSlide(nextIndex);
      indicators[nextIndex]?.focus();
      startAutoplay();
    });
  });

  startAutoplay();
  console.log("Hero slider initialized:", slides.length, "slides");
}
