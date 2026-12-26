let productImageSlidersCleanup;

function initProductImageSliders() {
  productImageSlidersCleanup?.();

  const controller = new AbortController();
  const panelImages = document.querySelectorAll(".panel-image");

  panelImages.forEach((container) => {
    const slides = [...container.querySelectorAll(".panel-slide")];
    const dots = container.querySelectorAll(".panel-dot");
    const prevBtn = container.querySelector(".panel-prev");
    const nextBtn = container.querySelector(".panel-next");
    let counter = container.querySelector(".panel-image-count");

    if (!counter) {
      counter = document.createElement("span");
      counter.className = "panel-image-count";
      counter.setAttribute("role", "status");
      counter.setAttribute("aria-live", "polite");
      counter.setAttribute("aria-atomic", "true");
      container.appendChild(counter);
    }

    let current = slides.findIndex((slide) =>
      slide.classList.contains("active"),
    );
    if (current < 0) current = 0;

    function updateSlideState() {
      slides.forEach((slide, index) => {
        slide.setAttribute("aria-hidden", String(index !== current));
      });
      dots.forEach((dot, index) => {
        const active = index === current;
        dot.classList.toggle("active", active);
        dot.setAttribute("aria-pressed", String(active));
      });
      counter.textContent = `${current + 1} / ${slides.length}`;
      counter.setAttribute(
        "aria-label",
        `Image ${current + 1} of ${slides.length}`,
      );
    }

    updateSlideState();

    if (slides.length <= 1) {
      container.classList.add("single-slide");
      return; // nothing to navigate, leave the single image as-is
    }

    if (container.closest(".product-panel.active")) {
      loadProductImage(slides[current].querySelector("img"));
    }

    function goTo(index) {
      slides[current].classList.remove("active");
      dots[current]?.classList.remove("active");

      current = (index + slides.length) % slides.length; // wraps both directions safely

      slides[current].classList.add("active");
      updateSlideState();
      loadProductImage(slides[current].querySelector("img"));
    }

    prevBtn?.addEventListener("click", () => goTo(current - 1), {
      signal: controller.signal,
    });
    nextBtn?.addEventListener("click", () => goTo(current + 1), {
      signal: controller.signal,
    });

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => goTo(i), {
        signal: controller.signal,
      });
    });
  });

  productImageSlidersCleanup = () => controller.abort();

  console.log(
    "Product image sliders initialized (manual nav):",
    panelImages.length,
    "panels",
  );
}
