let navbarEntranceCleanup;
let navbarScrollspyCleanup;
let navbarAutoCloseCleanup;
let navbarNavigationLock = null;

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

  const navbar = document.querySelector(".navbar");
  const navbarMenu = document.getElementById("navbarMenu");
  const toggle = document.querySelector(".navbar-toggler");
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

  const navLinkHandlers = new Map();
  navLinks.forEach((link) => {
    const handler = (event) => {
      const href = link.getAttribute("href");
      if (href?.startsWith("#")) {
        event.preventDefault();
        closeMenuOnNavigation();
        navbarNavigationLock = {
          href,
          expiresAt: Date.now() + 5000,
        };

        navLinks.forEach((navLink) => {
          const active = navLink === link;
          navLink.classList.toggle("active", active);
          if (active) {
            navLink.setAttribute("aria-current", "location");
          } else {
            navLink.removeAttribute("aria-current");
          }
        });

        window.requestAnimationFrame(() => {
          const target = document.querySelector(href);
          if (!target) return;

          const navbarHeight = navbar?.offsetHeight || 84;
          const top =
            window.scrollY +
            target.getBoundingClientRect().top -
            navbarHeight -
            16;
          window.scrollTo({
            top: Math.max(0, top),
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "auto"
              : "smooth",
          });
          history.replaceState(null, "", href);

          window.setTimeout(() => {
            navLinks.forEach((navLink) => {
              const active = navLink.getAttribute("href") === href;
              navLink.classList.toggle("active", active);
              if (active) {
                navLink.setAttribute("aria-current", "location");
              } else {
                navLink.removeAttribute("aria-current");
              }
            });
            window.dispatchEvent(new Event("scroll"));
          }, 600);
        });
        return;
      }

      closeMenuOnNavigation();
    };
    navLinkHandlers.set(link, handler);
    link.addEventListener("click", handler);
  });

  function onMenuShown() {
    toggle?.setAttribute("aria-expanded", "true");
    const hash = window.location.hash;
    if (hash?.startsWith("#")) {
      const target = document.querySelector(hash);
      if (target) {
        const targetTop = target.getBoundingClientRect().top;
        const navHeight = navbar?.offsetHeight || 84;
        if (targetTop >= -navHeight && targetTop <= navHeight + 120) {
          navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === hash;
            link.classList.toggle("active", isActive);
            if (isActive) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
          return;
        }
      }
    }
    window.dispatchEvent(new Event("scroll"));
  }

  function onMenuHidden() {
    toggle?.setAttribute("aria-expanded", "false");
  }

  function onDocumentKeydown(event) {
    if (event.key === "Escape" && navbarMenu.classList.contains("show")) {
      bsCollapse.hide();
      toggle?.focus();
    }
  }

  function onDocumentClick(event) {
    if (
      navbarMenu.classList.contains("show") &&
      !navbar?.contains(event.target)
    ) {
      bsCollapse.hide();
    }
  }

  navbarMenu.addEventListener("shown.bs.collapse", onMenuShown);
  navbarMenu.addEventListener("hidden.bs.collapse", onMenuHidden);
  document.addEventListener("keydown", onDocumentKeydown);
  document.addEventListener("click", onDocumentClick);

  navbarAutoCloseCleanup = () => {
    navLinkHandlers.forEach((handler, link) => {
      link.removeEventListener("click", handler);
    });
    navbarMenu.removeEventListener("shown.bs.collapse", onMenuShown);
    navbarMenu.removeEventListener("hidden.bs.collapse", onMenuHidden);
    document.removeEventListener("keydown", onDocumentKeydown);
    document.removeEventListener("click", onDocumentClick);
    bsCollapse.dispose();
  };
}

function initNavbarScrollspy() {
  navbarScrollspyCleanup?.();
  navbarScrollspyCleanup = undefined;

  const navbar = document.querySelector(".navbar");
  const navLinks = [...document.querySelectorAll(".navbar-nav .nav-link")];
  if (!navbar) {
    console.warn("initNavbarScrollspy: navbar not found");
    return;
  }

  const root = document.documentElement;
  const navbarMenu = navbar.querySelector(".navbar-collapse");

  function getSections() {
    return navLinks
      .map((link) => {
        const href = link.getAttribute("href");
        return href?.startsWith("#")
          ? document.querySelector(href)
          : null;
      })
      .filter(Boolean)
      .filter(
        (section, index, sections) =>
          sections.indexOf(section) === index,
      )
      .sort((first, second) => {
        const position = first.compareDocumentPosition(second);
        if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
        if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
        return 0;
      });
  }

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

    if (
      navbarNavigationLock &&
      Date.now() < navbarNavigationLock.expiresAt
    ) {
      const lockedHref = navbarNavigationLock.href;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === lockedHref;
        link.classList.toggle("active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
      return;
    }

    navbarNavigationLock = null;

    const navHeight =
      parseFloat(
        window
          .getComputedStyle(root)
          .getPropertyValue("--navbar-scroll-offset"),
      ) || navbar.offsetHeight;

    const hashHref = window.location.hash;
    if (hashHref?.startsWith("#")) {
      const hashTarget = document.querySelector(hashHref);
      if (hashTarget) {
        const hashTargetTop = hashTarget.getBoundingClientRect().top;
        if (hashTargetTop >= -navHeight && hashTargetTop <= navHeight + 120) {
          navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === hashHref;
            link.classList.toggle("active", isActive);
            if (isActive) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
          return;
        }
      }
    }

    const sections = getSections();
    if (!sections.length || !navLinks.length) return;
    const scrollBottom = window.scrollY + window.innerHeight;
    const pageBottom = document.documentElement.scrollHeight;
    const activeSection =
      scrollBottom >= pageBottom - 2
        ? sections[sections.length - 1]
        : sections.reduce((current, section) => {
            return section.getBoundingClientRect().top <= navHeight + 8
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
