---
name: component-development
description: Reusable HTML fragment development, component loading, JavaScript initialization, shared CSS, and modular website architecture. Use when creating, modifying, or maintaining reusable website components and sections.
---

# Component Development

## Objective

Build reusable and maintainable components for Ocean Tiles and Granites while preserving the existing project architecture.

## Existing architecture

- `index.html` assembles the website.
- `components/` contains reusable HTML fragments.
- `sections/` contains website sections.
- `assets/css/` contains shared and section-specific styles.
- `assets/js/` contains component loading and functionality.

## Before creating a component

1. Inspect existing components.
2. Identify whether an existing component can be reused.
3. Check whether the requested functionality already exists.
4. Identify required CSS and JavaScript.
5. Understand how the component is loaded into the page.

## HTML component guidelines

- Keep components focused on a single responsibility.
- Use semantic HTML.
- Avoid unnecessary dependencies between components.
- Use consistent class naming.
- Avoid duplicating shared markup.
- Keep content structure readable.

## CSS guidelines

- Reuse global styles and CSS variables.
- Keep component-specific styles in relevant stylesheets.
- Avoid global selectors that unintentionally affect other components.
- Avoid duplicate styles.
- Ensure component styles work at different viewport widths.

## JavaScript guidelines

- Keep component behavior separate from markup.
- Initialize dependent functionality only after the component loads.
- Avoid attaching duplicate event listeners.
- Use reusable initialization functions.
- Handle missing elements safely.
- Handle asynchronous operations and errors appropriately.

## Fragment loading

When adding or modifying HTML fragments:

- Inspect the existing component loader.
- Update `index.html` references when necessary.
- Ensure loading promises resolve before dependent initialization.
- Preserve the existing loading mechanism.
- Avoid introducing a second fragment-loading system.

## Reusability guidelines

- Build reusable components when functionality or structure is genuinely shared.
- Avoid creating components for trivial one-time elements.
- Keep component responsibilities clear.
- Avoid tightly coupling unrelated sections.
- Prefer configuration or data-driven rendering when it simplifies repeated content.

## Completion checklist

- Component loads correctly.
- Required styles are applied.
- JavaScript initializes correctly.
- No duplicate event listeners are introduced.
- Responsive behavior is maintained.
- Existing components continue working.
- Asset paths and filename capitalization are preserved.

## Expected outcome

Create modular components that can be maintained independently and reused without introducing unnecessary complexity.
