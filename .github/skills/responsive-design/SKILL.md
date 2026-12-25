---
name: responsive-design
description: Responsive and mobile-first website design practices covering layouts, navigation, typography, images, forms, breakpoints, and device-specific usability. Use when creating or reviewing responsive interfaces.
---

# Responsive Design

## Objective

Ensure Ocean Tiles and Granites provides a consistent and user-friendly experience across mobile, tablet, laptop, and desktop devices.

## Design approach

- Prioritize mobile usability.
- Use flexible layouts instead of fixed dimensions.
- Follow the existing design language.
- Reuse existing responsive utilities and breakpoints.
- Avoid unnecessary layout changes between screen sizes.

## Layout guidelines

- Use CSS Flexbox and Grid appropriately.
- Allow content to wrap naturally.
- Avoid fixed-width containers that overflow smaller screens.
- Ensure sections have consistent spacing and appropriate alignment.
- Check long headings and text wrapping.

## Navigation

- Ensure navigation is usable on smaller screens.
- Check mobile menu interactions and avoid overflowing navigation links.
- Maintain accessible menu controls that can be operated using a keyboard.

## Images and media

- Use responsive image sizing and preserve image aspect ratios.
- Avoid stretched or distorted images; use appropriate `object-fit` behavior.
- Consider image loading performance.

## Typography

- Maintain readable font sizes and appropriate line heights.
- Prevent headings from overflowing.
- Keep text widths comfortable for reading.
- Avoid excessive font-size changes between breakpoints.

## Forms and buttons

- Ensure form fields fit smaller screens.
- Use touch-friendly buttons.
- Prevent labels and input fields from overlapping.
- Display validation messages clearly.
- Maintain sufficient spacing between interactive controls.

## Responsive validation

Review these representative viewport widths when practical. They are review targets, not mandatory breakpoints.

| Device | Width |
| --- | ---: |
| Small mobile | 320px |
| Mobile | 375px |
| Large mobile | 430px |
| Tablet | 768px |
| Laptop | 1024px |
| Desktop | 1440px |

## Common issues to check

- Horizontal scrolling or text overflow.
- Overlapping elements or broken image alignment.
- Navigation overflow.
- Excessive mobile spacing.
- Buttons outside the viewport.
- Incorrect section heights.
- Unusable form layouts.

## Expected outcome

Deliver responsive layouts that remain visually consistent, readable, accessible, and easy to navigate across devices.
