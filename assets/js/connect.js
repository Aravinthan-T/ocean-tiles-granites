let projectEnquiryCleanup;

function initProjectEnquiry() {
  projectEnquiryCleanup?.();
  projectEnquiryCleanup = undefined;

  const form = document.getElementById("projectEnquiryForm");
  if (!form) {
    console.warn("initProjectEnquiry: project enquiry form not found");
    return;
  }

  const category = form.querySelector("#projectCategory");
  const details = form.querySelector("#projectDetails");
  const message = form.querySelector('input[name="text"]');
  const controller = new AbortController();

  if (!category || !details || !message) {
    console.error("initProjectEnquiry: required form fields are missing");
    return;
  }

  form.addEventListener(
    "submit",
    () => {
      const projectDetails = details.value.trim();
      const parts = [
        "Hello, I would like to discuss a project with Ocean Tiles and Granites.",
        `Product category: ${category.value}`,
      ];

      if (projectDetails) {
        parts.push(`Project details: ${projectDetails}`);
      }

      message.value = parts.join("\n");
    },
    { signal: controller.signal },
  );

  projectEnquiryCleanup = () => controller.abort();
}
