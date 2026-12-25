function initNavbarAutoClose() {
  const navbarMenu = document.getElementById("navbarMenu");
  const navLinks = navbarMenu ? navbarMenu.querySelectorAll(".nav-link") : [];

  if (!navbarMenu) return;

  const bsCollapse = new bootstrap.Collapse(navbarMenu, { toggle: false });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarMenu.classList.contains("show")) {
        bsCollapse.hide();
      }
    });
  });
}

function initNavbarScrollspy() {
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const sections = [...navLinks]
    .map((link) => link.getAttribute("href"))
    .filter((href) => href?.startsWith("#"))
    .map((href) => document.getElementById(href.slice(1)))
    .filter(Boolean);

  if (!sections.length || !navLinks.length) {
    console.warn("initNavbarScrollspy: sections or nav links not found", {
      sections: sections.length,
      navLinks: navLinks.length,
    });
    return;
  }

  let ticking = false;

  function activateNavLink() {
    const navHeight = document.querySelector(".navbar")?.offsetHeight || 90;
    const scrollBottom = window.scrollY + window.innerHeight;
    const pageBottom = document.documentElement.scrollHeight;

    const activeSection =
      scrollBottom >= pageBottom - 2
        ? sections[sections.length - 1]
        : sections.reduce((current, section) => {
            return section.getBoundingClientRect().top <= navHeight + 20
              ? section
              : current;
          }, sections[0]);
    const currentSection = activeSection.id;

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentSection}`;
      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        activateNavLink();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll);
  activateNavLink();
  console.log("Navbar scrollspy initialized:", sections.length, "sections");
}
