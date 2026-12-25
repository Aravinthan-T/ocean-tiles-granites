---
name: html-css-standards
description: HTML5 and CSS3 coding standards, semantic markup, reusable styling, CSS variables, accessibility, and maintainable frontend conventions. Use when creating or modifying HTML and CSS.
---

# HTML and CSS Standards

## Objective

Write clean, semantic, accessible, reusable, and maintainable HTML and CSS for Ocean Tiles and Granites.

## HTML guidelines

- Use semantic HTML5 elements wherever appropriate.
- Maintain a logical heading hierarchy.
- Use meaningful IDs and class names.
- Associate labels with form controls.
- Add descriptive alt text to meaningful images.
- Use buttons for actions and links for navigation.
- Avoid unnecessary nested elements.
- Avoid unnecessary inline CSS and JavaScript.
- Keep markup readable and consistently formatted.

## CSS guidelines

- Follow the existing stylesheet structure.
- Reuse CSS custom properties from `assets/css/style.css`.
- Prefer reusable classes over repeated declarations.
- Use Flexbox and Grid where appropriate.
- Prefer responsive units such as `rem`, `%`, and `fr`.
- Avoid unnecessary fixed widths and heights.
- Avoid excessive specificity and unnecessary `!important`.
- Group related styles logically and keep media queries organized.

## Responsive styling

- Design layouts that adapt to different screen sizes.
- Avoid horizontal overflow and ensure images scale appropriately.
- Check navigation, buttons, forms, and content spacing.
- Use existing breakpoints where possible; avoid conflicting breakpoints.

## Reusability

- Inspect existing classes before creating new ones.
- Avoid duplicate styling.
- Extract genuinely repeated patterns into shared classes.
- Do not create abstractions for one-time styling without a reason.

## Accessibility

- Maintain sufficient color contrast and visible keyboard focus.
- Use appropriate form labels.
- Do not rely only on color to communicate information.
- Use ARIA attributes only when necessary.

## Before completing changes

1. Check for duplicate CSS and conflicting selectors.
2. Verify responsive behavior.
3. Verify semantic HTML.
4. Confirm existing styles have not been unintentionally affected.

## Expected outcome

Produce consistent HTML and CSS that follow the existing design system and remain easy to maintain.
