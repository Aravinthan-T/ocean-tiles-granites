let navbarEntranceCleanup;
let navbarScrollspyCleanup;
let navbarAutoCloseCleanup;

function initNavbarEntrance() {
  navbarEntranceCleanup?.();
  navbarEntranceCleanup = undefined;

  const navbar = document.querySelector(".navbar");
  const gsap = window.gsap;
  if (!navbar || !gsap?.matchMedia) return;

  const motion = gsap.matchMedia();
  motion.add("(prefers-reduced-motion: no-preference)", () => {
    const context = gsap.context(() => {
      gsap.from(navbar, {
        opacity: 0,
        y: -12,
        duration: 0.55,
        ease: "power2.out",
      });
    }, navbar);

    return () => context.revert();
  });

  navbarEntranceCleanup = () => motion.revert();
}

function initNavbarAutoClose() {
  navbarAutoCloseCleanup?.();
  navbarAutoCloseCleanup = undefined;

  const navbarMenu = document.getElementById("navbarMenu");
  if (!navbarMenu || !window.bootstrap?.Collapse) return;

  const navLinks = navbarMenu.querySelectorAll(
    ".nav-link, .navbar-contact-link",
  );
  const bsCollapse = new bootstrap.Collapse(navbarMenu, { toggle: false });

  function closeMenuOnNavigation() {
    if (navbarMenu.classList.contains("show")) {
      bsCollapse.hide();
    }
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenuOnNavigation);
  });

  navbarAutoCloseCleanup = () => {
    navLinks.forEach((link) => {
      link.removeEventListener("click", closeMenuOnNavigation);
    });
    bsCollapse.dispose();
  };
}

function initNavbarScrollspy() {
  navbarScrollspyCleanup?.();
  navbarScrollspyCleanup = undefined;

  const navbar = document.querySelector(".navbar");
  const navLinks = [...document.querySelectorAll(".navbar-nav .nav-link")];
  const sections = navLinks
    .map((link) => link.getAttribute("href"))
    .filter((href) => href?.startsWith("#"))
    .map((href) => document.getElementById(href.slice(1)))
    .filter(Boolean)
    .sort((first, second) => {
      const position = first.compareDocumentPosition(second);
      if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
      if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
      return 0;
    });

  if (!navbar) {
    console.warn("initNavbarScrollspy: navbar not found");
    return;
  }

  const root = document.documentElement;
  const navbarMenu = navbar.querySelector(".navbar-collapse");
  function updateNavbarScrollOffset() {
    let navbarHeight = navbar.offsetHeight;
    if (
      navbarMenu &&
      (navbarMenu.classList.contains("show") ||
        navbarMenu.classList.contains("collapsing"))
    ) {
      navbarHeight -=
        navbarMenu.offsetHeight +
        (parseFloat(window.getComputedStyle(navbarMenu).marginTop) || 0);
    }

    const scrollGap =
      parseFloat(
        window
          .getComputedStyle(root)
          .getPropertyValue("--anchor-scroll-gap"),
      ) || 0;
    root.style.setProperty(
      "--navbar-scroll-offset",
      `${Math.max(0, navbarHeight) + scrollGap}px`,
    );
  }
  updateNavbarScrollOffset();

  const navbarResizeObserver = window.ResizeObserver
    ? new window.ResizeObserver(updateNavbarScrollOffset)
    : null;
  navbarResizeObserver?.observe(navbar);
  if (!navbarResizeObserver) {
    window.addEventListener("resize", updateNavbarScrollOffset);
  }

  if (!sections.length || !navLinks.length) {
    console.warn("initNavbarScrollspy: sections or nav links not found", {
      sections: sections.length,
      navLinks: navLinks.length,
    });
  }

  let frameId = 0;

  function updateScrollState() {
    navbar.classList.toggle("is-scrolled", window.scrollY > 8);

    if (!sections.length || !navLinks.length) return;

    const navHeight =
      parseFloat(
        window
          .getComputedStyle(root)
          .getPropertyValue("--navbar-scroll-offset"),
      ) || navbar.offsetHeight;
    const scrollBottom = window.scrollY + window.innerHeight;
    const pageBottom = document.documentElement.scrollHeight;
    const activeSection =
      scrollBottom >= pageBottom - 2
        ? sections[sections.length - 1]
        : sections.reduce((current, section) => {
            return section.getBoundingClientRect().top <= navHeight
              ? section
              : current;
          }, sections[0]);

    navLinks.forEach((link) => {
      const isActive =
        link.getAttribute("href") === `#${activeSection.id}`;
      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function onScroll() {
    if (frameId) return;
    frameId = window.requestAnimationFrame(() => {
      frameId = 0;
      updateScrollState();
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  updateScrollState();

  navbarScrollspyCleanup = () => {
    window.removeEventListener("scroll", onScroll);
    navbarResizeObserver?.disconnect();
    if (!navbarResizeObserver) {
      window.removeEventListener("resize", updateNavbarScrollOffset);
    }
    root.style.removeProperty("--navbar-scroll-offset");
    if (frameId) window.cancelAnimationFrame(frameId);
  };
}

function initBrandsReveal() {
  brandsRevealCleanup?.();
  brandsRevealCleanup = undefined;

  const section = document.querySelector("#brands");
  const heading = section?.querySelector("h2");
  const slider = section?.querySelector(".brand-slider");
  const gsap = window.gsap;

  if (!section || !heading || !slider || !gsap?.matchMedia || !window.ScrollTrigger) {
    return;
  }

  const motion = gsap.matchMedia();
  motion.add("(prefers-reduced-motion: no-preference)", () => {
    const context = gsap.context(() => {
      gsap.from([heading, slider], {
        opacity: 0,
        y: 14,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });
    }, section);

    window.ScrollTrigger.refresh();
    return () => context.revert();
  });

  brandsRevealCleanup = () => motion.revert();
}

let brandsRevealCleanup;
