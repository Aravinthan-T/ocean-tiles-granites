---
name: gsap-animation
description: "Reusable guidance for planning, implementing, and reviewing premium GSAP animations in this site's HTML, CSS, and Vanilla JavaScript architecture. Use for GSAP, ScrollTrigger, motion, and animation integration tasks."
---

# GSAP Animation

## Objective

Create premium, elegant, and responsive motion for Ocean Tiles and Granites using
GSAP and ScrollTrigger while preserving the existing website architecture,
performance, accessibility, and usability.

## GSAP architecture

- Use GSAP as the primary animation library and ScrollTrigger for scroll-based
  effects.
- Coordinate related motion with GSAP timelines rather than independent,
  competing tweens.
- Extract reusable animation functions for repeated patterns and use consistent
  duration, delay, and easing conventions within each feature.
- Make animation initialization idempotent so repeated fragment or page
  initialization does not attach duplicate listeners or create duplicate
  timelines and triggers.
- Register GSAP plugins only when the feature needs them. Register
  ScrollTrigger before creating ScrollTrigger-based animations.
- Keep animation ownership clear: each component or section should initialize
  and clean up its own animations.

## Existing project compatibility

- Work within the existing HTML fragments, CSS, Vanilla JavaScript, and
  Bootstrap architecture.
- Do not introduce React, Tailwind, or another framework.
- Respect the existing component loader lifecycle. Initialize an animation only
  after its target fragment has loaded and its elements are available.
- Support dynamically inserted content. Refresh affected ScrollTriggers after
  layout-changing content is inserted, and avoid initializing the same targets
  more than once.
- Keep animation behavior in the existing JavaScript structure and styling in
  the relevant existing stylesheets. Do not create a second component loader or
  duplicate existing interaction logic.

## Animation design

- Build motion that feels premium, elegant, and visually engaging while
  preserving the website's visual identity and content hierarchy.
- Prioritize cinematic hero entrances, coordinated headline and CTA motion,
  hero image transitions, scroll storytelling, image reveals, restrained
  parallax, and interactive product cards.
- Use staggered reveals and timelines to establish hierarchy and guide attention.
- Keep timing and easing deliberate and consistent. Use smooth, controlled
  easing rather than random motion, excessive bouncing, or distracting
  continuous movement.
- Animate only elements whose motion supports the content or interaction.

## Performance

- Prefer transform and opacity animations; avoid repeatedly animating layout
  properties such as width, height, top, or left.
- Use a small number of coordinated ScrollTriggers instead of creating
  unnecessary triggers for every child element.
- Avoid unnecessary animation of large images and expensive effects on mobile.
- Use `will-change` sparingly and only while an element is actively animating.
- Clean up event listeners, timelines, GSAP contexts, and ScrollTriggers when a
  component is removed, reinitialized, or otherwise leaves its lifecycle.
- Keep touch and mobile layouts responsive; do not let animation setup block
  content rendering or interaction.

## Accessibility

- Respect `prefers-reduced-motion`. Provide reduced or no motion while keeping
  content and controls usable.
- The page must remain usable without GSAP, JavaScript, or successful animation
  initialization. Never leave essential content hidden while waiting for an
  animation.
- Preserve keyboard navigation, visible focus, and control semantics. Do not
  make hover the only way to reveal or operate content.
- Avoid scroll-jacking, forced scrolling, or motion that prevents users from
  controlling page navigation.

## Responsive behavior

- Use GSAP `matchMedia` when animation behavior should differ by viewport or
  reduced-motion preference.
- Adapt or disable expensive effects on smaller screens instead of shrinking
  desktop-only motion into a mobile layout.
- Ensure interactive behavior also works with touch and without hover.
- Verify representative mobile, tablet, and desktop layouts after animation is
  added.

## Code quality

- Reuse existing components, utilities, CSS variables, and interaction
  patterns.
- Keep animation code modular, component-scoped, and easy to disable or clean
  up.
- Avoid duplicate animation logic and unnecessary dependencies or abstractions.
- Do not modify unrelated styles or functionality.

## Reference inspiration

- Use [21st.dev](https://21st.dev) and [GSAP's official documentation and
  examples](https://gsap.com/docs/) for visual and technical inspiration.
- Adapt useful ideas to this project's HTML, CSS, and Vanilla JavaScript
  architecture; do not copy framework-specific implementations directly.

## Validation checklist

- Confirm fragments load before their animations initialize.
- Check the page with animations enabled, with reduced motion enabled, and when
  GSAP or JavaScript is unavailable.
- Verify keyboard and touch interaction, visible focus, and that content is
  never permanently hidden.
- Review mobile and desktop layouts, scroll behavior, and browser console output.
- Confirm repeated initialization does not duplicate listeners, timelines, or
  ScrollTriggers.
