---
name: create-component
description: Create or improve reusable HTML fragments and website components using existing loading, styling, and initialization patterns.
---

# Create Reusable Website Component

Create or improve the following component:

${input:component:Describe the component and its expected functionality}

## Instructions

1. Inspect the existing components and sections.
2. Understand the existing HTML fragment loader.
3. Check whether similar components already exist.
4. Read `.github/copilot-instructions.md`.
5. Read `.github/skills/component-development/SKILL.md`.
6. Identify the appropriate location for the new component.
7. Implement reusable and semantic HTML.
8. Add component-specific styles to the appropriate existing stylesheet.
9. Implement JavaScript functionality only when necessary.
10. Ensure dependent JavaScript initializes after fragment loading.
11. Update `index.html` references when required.
12. Verify responsive behavior and existing functionality.

## Reusability requirements

- Avoid duplicated markup.
- Reuse shared CSS variables and utilities.
- Keep component responsibilities focused.
- Avoid unnecessary global styles.
- Use data-driven rendering when appropriate.
- Maintain consistent naming conventions.

## Restrictions

- Do not create unnecessary files.
- Do not introduce another component-loading mechanism.
- Do not modify unrelated components.
- Do not change existing design conventions without approval.

## Expected output

Provide:

- Component implementation summary.
- Files created or modified.
- How the component is loaded.
- Required JavaScript initialization.
- Reusable styles or utilities used.
- Validation performed.
