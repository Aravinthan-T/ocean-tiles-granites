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

    let current = slides.findIndex((slide) =>
      slide.classList.contains("active"),
    );
    if (current < 0) current = 0;

    slides.forEach((slide, index) => {
      slide.setAttribute("aria-hidden", String(index !== current));
    });

    if (container.closest(".product-panel.active")) {
      loadProductImage(slides[current]?.querySelector("img"));
    }

    if (slides.length <= 1) {
      container.classList.add("single-slide");
      return;
    }

    let counter = container.querySelector(".panel-image-count");
    if (!counter) {
      counter = document.createElement("span");
      counter.className = "panel-image-count";
      counter.setAttribute("role", "status");
      counter.setAttribute("aria-live", "polite");
      counter.setAttribute("aria-atomic", "true");
      container.appendChild(counter);
    }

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

let productGalleryCleanup;

function initProductGallery() {
  productGalleryCleanup?.();

  const dialog = document.querySelector(".product-gallery-dialog");
  const title = dialog?.querySelector("#product-gallery-title");
  const count = dialog?.querySelector(".product-gallery-count");
  const mainImage = dialog?.querySelector(".product-gallery-image");
  const thumbnails = dialog?.querySelector(".product-gallery-thumbnails");
  const closeButton = dialog?.querySelector(".product-gallery-close");
  const previousButton = dialog?.querySelector(".product-gallery-prev");
  const nextButton = dialog?.querySelector(".product-gallery-next");

  if (
    !dialog ||
    !title ||
    !count ||
    !mainImage ||
    !thumbnails ||
    !closeButton ||
    !previousButton ||
    !nextButton
  ) {
    console.warn("initProductGallery: gallery dialog controls not found");
    return;
  }

  const controller = new AbortController();
  let images = [];
  let selectedIndex = 0;

  function showImage(index) {
    selectedIndex = (index + images.length) % images.length;
    const image = images[selectedIndex];
    const source = image.dataset.src || image.getAttribute("src");

    if (!source) {
      console.error("initProductGallery: selected image has no source");
      return;
    }

    mainImage.src = source;
    mainImage.alt = image.alt;
    count.textContent = `Image ${selectedIndex + 1} of ${images.length}`;

    thumbnails.querySelectorAll(".product-gallery-thumbnail").forEach(
      (thumbnail, thumbnailIndex) => {
        thumbnail.setAttribute(
          "aria-pressed",
          String(thumbnailIndex === selectedIndex),
        );
      },
    );
  }

  function openGallery(panel) {
    images = [
      ...panel.querySelectorAll(
        ".panel-slide img, .product-gallery-assets img",
      ),
    ];
    if (!images.length) {
      console.warn("initProductGallery: no images found for product panel");
      return;
    }

    const category = panel
      .querySelector(".panel-label")
      ?.textContent.trim()
      .replace(/^\d+\s*[—–-]\s*/, "");
    title.textContent = `Explore ${category || "Product"} Collection`;

    const thumbnailButtons = images.map((image, index) => {
      const button = document.createElement("button");
      button.className = "product-gallery-thumbnail";
      button.type = "button";
      button.dataset.galleryIndex = String(index);
      button.setAttribute("aria-pressed", "false");
      button.setAttribute(
        "aria-label",
        `Show image ${index + 1} of ${images.length}: ${image.alt}`,
      );

      const thumbnail = document.createElement("img");
      thumbnail.src = image.dataset.src || image.getAttribute("src") || "";
      thumbnail.alt = "";
      thumbnail.loading = "lazy";
      thumbnail.decoding = "async";
      button.appendChild(thumbnail);

      return button;
    });

    thumbnails.replaceChildren(...thumbnailButtons);
    const activeIndex = images.findIndex((image) =>
      image.closest(".panel-slide")?.classList.contains("active"),
    );
    showImage(activeIndex < 0 ? 0 : activeIndex);
    previousButton.hidden = images.length < 2;
    nextButton.hidden = images.length < 2;
    dialog.showModal();
  }

  document
    .querySelectorAll(".product-panel .panel-contact")
    .forEach((trigger) => {
      trigger.addEventListener(
        "click",
        () => {
          const panel = trigger.closest(".product-panel");
          if (panel) openGallery(panel);
        },
        { signal: controller.signal },
      );
    });

  thumbnails.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const thumbnail = target.closest(".product-gallery-thumbnail");
      const index = Number(thumbnail?.dataset.galleryIndex);
      if (Number.isInteger(index) && index >= 0 && index < images.length) {
        showImage(index);
      }
    },
    { signal: controller.signal },
  );

  closeButton.addEventListener("click", () => dialog.close(), {
    signal: controller.signal,
  });
  previousButton.addEventListener(
    "click",
    () => showImage(selectedIndex - 1),
    { signal: controller.signal },
  );
  nextButton.addEventListener(
    "click",
    () => showImage(selectedIndex + 1),
    { signal: controller.signal },
  );
  dialog.addEventListener(
    "click",
    (event) => {
      if (event.target === dialog) dialog.close();
    },
    { signal: controller.signal },
  );
  dialog.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        dialog.close();
      }
    },
    { signal: controller.signal },
  );

  productGalleryCleanup = () => {
    controller.abort();
    if (dialog.open) dialog.close();
  };
}
