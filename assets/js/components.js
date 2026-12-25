async function loadComponent(id, file) {
  const container = document.getElementById(id);

  if (!container) {
    throw new Error(`Cannot load ${file}: container #${id} was not found`);
  }

  try {
    const response = await fetch(file);
    if (!response.ok) {
      throw new Error(`Failed to load ${file}: ${response.status}`);
    }

    container.innerHTML = await response.text();
  } catch (error) {
    console.error(`Error loading component into #${id}:`, error);

    const message = document.createElement("p");
    message.className = "component-load-error";
    message.setAttribute("role", "alert");
    message.textContent =
      "This section could not be loaded. Please reload the page.";
    container.replaceChildren(message);

    throw error;
  }
}
