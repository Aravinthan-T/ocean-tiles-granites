function renderFaq() {
  const container = document.getElementById("faqContainer");
  if (!container) return;

  container.innerHTML = "";

  faqData.forEach((faq, index) => {
    const card = document.createElement("div");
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
        <button
          class="faq-expand-btn"
          type="button"
          aria-label="${faq.question}"
          aria-expanded="false"
          aria-controls="${answerId}"
        >
          <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
        </button>

        <span class="faq-number">0${index + 1}</span>

        <h3 class="faq-question" id="${questionId}">${faq.question}</h3>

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

    const setExpanded = (targetCard, expanded) => {
      targetCard.classList.toggle("active", expanded);
      targetCard
        .querySelector(".faq-expand-btn")
        .setAttribute("aria-expanded", String(expanded));
      targetCard
        .querySelector(".faq-answer")
        .setAttribute("aria-hidden", String(!expanded));
    };

    card.addEventListener("click", () => {
      const active = container.querySelector(".faq-card.active");
      if (active && active !== card) {
        setExpanded(active, false);
      }
      setExpanded(card, !card.classList.contains("active"));
    });

    container.appendChild(card);
  });
}
