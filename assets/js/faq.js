let faqRenderCleanup;

function renderFaq() {
  const container = document.getElementById("faqContainer");
  if (!container) return;

  faqRenderCleanup?.();

  const section = container.closest(".faq-section");
  const gsapAvailable =
    window.gsap && typeof window.gsap.timeline === "function";
  const controller = new AbortController();
  const timelines = new Map();

  section?.classList.toggle("gsap-enabled", Boolean(gsapAvailable));
  container.innerHTML = "";

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function getTimeline(card) {
    if (timelines.has(card)) return timelines.get(card);

    const answer = card.querySelector(".faq-answer");
    const paragraph = answer.querySelector("p");
    const timeline = window.gsap
      .timeline({
        paused: true,
        onReverseComplete: () => {
          window.gsap.set(answer, {
            clearProps: "height",
          });
          window.gsap.set(paragraph, {
            clearProps: "opacity,visibility,transform",
          });
        },
      })
      .fromTo(
        answer,
        { height: 0 },
        {
          height: "auto",
          duration: 0.46,
          ease: "power3.out",
        },
        0,
      )
      .fromTo(
        paragraph,
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.34,
          ease: "power2.out",
        },
        0.14,
      );

    timelines.set(card, timeline);
    return timeline;
  }

  function setExpanded(card, expanded) {
    card.classList.toggle("active", expanded);
    card
      .querySelector(".faq-question-toggle")
      .setAttribute("aria-expanded", String(expanded));
    card
      .querySelector(".faq-answer")
      .setAttribute("aria-hidden", String(!expanded));

    if (!gsapAvailable) return;

    const answer = card.querySelector(".faq-answer");
    const paragraph = answer.querySelector("p");

    if (prefersReducedMotion()) {
      const timeline = timelines.get(card);
      if (timeline) {
        timeline.pause();
        timeline.progress(expanded ? 1 : 0);
      }

      window.gsap.set(answer, {
        height: expanded ? "auto" : 0,
      });
      window.gsap.set(paragraph, {
        autoAlpha: expanded ? 1 : 0,
        y: expanded ? 0 : 10,
      });
      return;
    }

    const timeline = getTimeline(card);
    if (expanded) {
      timeline.play();
    } else {
      timeline.reverse();
    }
  }

  faqData.forEach((faq, index) => {
    const card = document.createElement("article");
    card.className = "faq-card";
    card.dataset.id = faq.id ?? index + 1;
    const questionId = `faq-question-${index + 1}`;
    const answerId = `faq-answer-${index + 1}`;

    const background = faq.image
      ? `<div class="faq-bg" style="background-image: url('${faq.image}')"></div>`
      : "";

    card.innerHTML = `
      ${background}

      <div class="faq-content">
        <h3 class="faq-question">
          <button
            class="faq-question-toggle"
            type="button"
            aria-expanded="false"
            aria-controls="${answerId}"
          >
            <span class="faq-question-copy">
              <span class="faq-number">0${index + 1}</span>
              <span class="faq-question-text" id="${questionId}">${faq.question}</span>
            </span>
            <span class="faq-toggle-icon" aria-hidden="true">
              <i class="bi bi-plus-lg"></i>
            </span>
          </button>
        </h3>

        <div
          class="faq-answer"
          id="${answerId}"
          role="region"
          aria-labelledby="${questionId}"
          aria-hidden="true"
        >
          <p>${faq.answer}</p>
        </div>
      </div>
    `;

    container.appendChild(card);
  });

  container.addEventListener(
    "click",
    (event) => {
      const toggle = event.target.closest(".faq-question-toggle");
      if (!toggle || !container.contains(toggle)) return;

      const card = toggle.closest(".faq-card");
      if (!card) return;

      const active = container.querySelector(".faq-card.active");
      if (active && active !== card) {
        setExpanded(active, false);
      }
      setExpanded(card, !card.classList.contains("active"));
    },
    { signal: controller.signal },
  );

  faqRenderCleanup = () => {
    controller.abort();
    timelines.forEach((timeline) => timeline.kill());
    timelines.clear();
  };
}
