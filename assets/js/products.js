function loadProductImage(image) {
  if (!image || !image.dataset.src || image.hasAttribute("src")) {
    return;
  }

  image.src = image.dataset.src;
}

let productTabsCleanup;

function initProductTabs() {
  productTabsCleanup?.();

  const section = document.querySelector(".products-section");
  const tabs = [...(section?.querySelectorAll(".product-tab") ?? [])];
  const panels = [...(section?.querySelectorAll(".product-panel") ?? [])];

  if (!tabs.length || !panels.length) {
    console.warn("initProductTabs: tabs or panels not found");
    return;
  }

  const gsapAvailable =
    window.gsap && typeof window.gsap.timeline === "function";
  const controller = new AbortController();
  let transitionTimeline;
  let transitionId = 0;

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  section?.classList.toggle("gsap-enabled", Boolean(gsapAvailable));

  function clearAnimationStyles() {
    if (!gsapAvailable) return;

    panels.forEach((panel) => {
      const text = panel.querySelectorAll(
        ".panel-label, h3, p, .panel-features li, .panel-contact",
      );
      const imageContainer = panel.querySelector(".panel-image");
      window.gsap.set([...text, imageContainer].filter(Boolean), {
        clearProps: "all",
      });
    });
  }

  function stopTransition() {
    transitionId += 1;
    transitionTimeline?.kill();
    transitionTimeline = null;
    clearAnimationStyles();
  }

  function setActivePanel(targetPanel) {
    panels.forEach((panel) => {
      const active = panel === targetPanel;
      panel.classList.toggle("active", active);
      panel.setAttribute("aria-hidden", String(!active));
    });

    tabs.forEach((tab) => {
      const active = tab.getAttribute("data-tab") ===
        targetPanel.getAttribute("data-panel");
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    loadProductImage(
      targetPanel.querySelector(".panel-slide.active img"),
    );
  }

  function waitForProductImage(panel) {
    const image = panel.querySelector(".panel-slide.active img");
    if (!image) return Promise.resolve();

    image.loading = "eager";

    if (!image.hasAttribute("src") && image.dataset.src) {
      image.src = image.dataset.src;
    }

    if (image.complete) return Promise.resolve();

    return new Promise((resolve) => {
      image.addEventListener("load", resolve, { once: true });
      image.addEventListener("error", resolve, { once: true });
    });
  }

  function activateTab(tab) {
    stopTransition();

    const target = tab.getAttribute("data-tab");
    const targetPanel = panels.find(
      (panel) => panel.getAttribute("data-panel") === target,
    );
    if (!targetPanel) return;

    tabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });

    const currentPanel = panels.find((panel) =>
      panel.classList.contains("active"),
    );
    if (targetPanel === currentPanel) return;

    if (!gsapAvailable || prefersReducedMotion()) {
      setActivePanel(targetPanel);
      return;
    }

    const thisTransition = transitionId;
    const imageReady = waitForProductImage(targetPanel);

    const revealPanel = () => {
      if (thisTransition !== transitionId) return;

      setActivePanel(targetPanel);
      const text = [
        ...targetPanel.querySelectorAll(
          ".panel-label, h3, p, .panel-features li, .panel-contact",
        ),
      ];
      const imageContainer = targetPanel.querySelector(".panel-image");

      window.gsap.set(text, { autoAlpha: 0, y: 18 });
      window.gsap.set(imageContainer, {
        autoAlpha: 0,
        clipPath: "inset(0 100% 0 0 round 20px)",
      });

      let textRevealed = false;
      let imageLoaded = false;
      const revealImage = () => {
        if (
          !textRevealed ||
          !imageLoaded ||
          thisTransition !== transitionId
        ) {
          return;
        }

        transitionTimeline = window.gsap.to(imageContainer, {
          autoAlpha: 1,
          clipPath: "inset(0 0% 0 0 round 20px)",
          duration: 0.46,
          ease: "power3.out",
          onComplete: () => {
            window.gsap.set(imageContainer, { clearProps: "all" });
          },
        });
      };

      transitionTimeline = window.gsap.to(text, {
        autoAlpha: 1,
        y: 0,
        duration: 0.3,
        stagger: 0.04,
        ease: "power3.out",
        onComplete: () => {
          window.gsap.set(text, { clearProps: "all" });
          textRevealed = true;
          revealImage();
        },
      });

      imageReady.then(() => {
        if (thisTransition !== transitionId) return;
        imageLoaded = true;
        revealImage();
      });
    };

    if (currentPanel) {
      const outgoingText = [
        ...currentPanel.querySelectorAll(
          ".panel-label, h3, p, .panel-features li, .panel-contact",
        ),
      ];
      const outgoingImage = currentPanel.querySelector(".panel-image");

      transitionTimeline = window.gsap.timeline({
        onComplete: () => {
          window.gsap.set(
            [...outgoingText, outgoingImage].filter(Boolean),
            { clearProps: "all" },
          );
          revealPanel();
        },
      });
      transitionTimeline
        .to(
          outgoingText,
          {
            autoAlpha: 0,
            y: -14,
            duration: 0.22,
            stagger: 0.018,
            ease: "power2.in",
          },
          0,
        )
        .to(
          outgoingImage,
          {
            autoAlpha: 0,
            clipPath: "inset(0 0 0 100% round 20px)",
            duration: 0.3,
            ease: "power2.in",
          },
          0,
        );
    } else {
      revealPanel();
    }
  }

  function onTabKeydown(event) {
    const tabIndex = tabs.indexOf(event.currentTarget);
    let nextIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (tabIndex + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (tabIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    nextTab.focus();
    activateTab(nextTab);
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activateTab(tab), {
      signal: controller.signal,
    });
    tab.addEventListener("keydown", onTabKeydown, {
      signal: controller.signal,
    });
  });

  const initialPanel = panels.find((panel) =>
    panel.classList.contains("active"),
  );
  if (initialPanel) {
    setActivePanel(initialPanel);
  }

  productTabsCleanup = () => {
    controller.abort();
    stopTransition();
    section?.classList.remove("gsap-enabled");
  };
}
