# Project Instructions – Ocean Tiles and Granites

## 1. Project Overview

Ocean Tiles and Granites is a business website showcasing tiles, granite, and modular kitchen products and services.

The project uses a lightweight, static, single-page website architecture built with:

- HTML5
- CSS3
- Vanilla JavaScript
- Bootstrap
- Bootstrap Icons

The primary objective is to build a modern, professional, responsive, accessible, and user-friendly business website.

Prioritize simplicity, maintainability, code reusability, performance, and future scalability.

## 2. Technology and Architecture

### Current Technology Stack

- HTML5 for page structure.
- CSS3 for styling and responsive layouts.
- Vanilla JavaScript for interactions and functionality.
- Bootstrap for existing layout utilities and components.
- Bootstrap Icons for icons.
- Vercel for deployment and hosting.

### Architecture Guidelines

- Follow the existing project architecture.
- Prefer browser-native functionality wherever practical.
- Do not introduce unnecessary libraries, dependencies, or build tools.
- Keep implementation lightweight and modular.
- Separate structure, presentation, and behavior.
- Reuse existing functionality instead of creating duplicate implementations.
- Keep future backend integration possible without unnecessary restructuring.
- Discuss significant architectural changes before implementation.

## 3. Project Structure

Follow the existing project structure:

```text
/
├── .github/
│   ├── copilot-instructions.md
│   ├── agents/
│   ├── skills/
│   └── prompts/
│
├── index.html
├── components/
├── sections/
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
│
└── package.json
```

Responsibilities:

- `index.html`: Main entry point and page assembly.
- `components/`: Reusable HTML fragments.
- `sections/`: Main website sections.
- `assets/css/`: Global and section-specific stylesheets.
- `assets/js/`: JavaScript functionality, data, and utilities.
- `assets/images/`: Website image assets.
- `.github/agents/`: Specialized AI agent definitions.
- `.github/skills/`: Reusable task-specific instructions and knowledge.
- `.github/prompts/`: Reusable task prompts.
- `.github/copilot-instructions.md`: Repository-wide development instructions.

Do not create additional folders or files unnecessarily.

## 4. HTML Standards

- Use semantic HTML5 elements.
- Maintain accessible markup.
- Use meaningful IDs, classes, and attributes.
- Add descriptive alternative text to meaningful images.
- Avoid unnecessary inline styles and inline JavaScript.
- Maintain consistent indentation and readable formatting.
- Use appropriate heading hierarchy.
- Ensure forms have properly associated labels.

## 5. CSS Standards

- Follow the existing CSS architecture.
- Reuse CSS custom properties defined in `assets/css/style.css`.
- Keep styles in the relevant existing stylesheet.
- Avoid duplicating CSS rules.
- Prefer reusable classes over repeated styling.
- Use responsive layouts and appropriate units.
- Avoid unnecessary `!important` declarations.
- Preserve the existing visual identity unless a redesign is requested.
- Maintain consistent spacing, typography, and colors.

## 6. JavaScript Standards

- Use browser-native JavaScript.
- Write modular and reusable functions.
- Use `const` by default and `let` when reassignment is required.
- Avoid unnecessary global variables.
- Avoid duplicate event listeners.
- Handle missing DOM elements safely.
- Use async/await for asynchronous operations.
- Implement appropriate error handling.
- Keep functions focused on a single responsibility.
- Avoid unnecessary DOM manipulation.

## 7. Reusability and Maintainability

- Inspect existing components and utilities before creating new ones.
- Reuse existing implementations wherever possible.
- Extract repeated functionality into reusable functions.
- Avoid duplicated HTML, CSS, and JavaScript.
- Follow consistent naming conventions.
- Keep components and functions easy to understand.
- Avoid overengineering simple requirements.
- Make changes in the smallest appropriate scope.

## 8. Component Loading and Initialization

The website loads reusable HTML fragments dynamically.

When modifying components:

- Follow the existing component-loading mechanism.
- Do not duplicate shared components.
- Ensure fragment loading completes before initializing dependent functionality.
- Use Promise-based initialization where appropriate.
- Attach event listeners only after the relevant elements exist.
- Avoid asynchronous loading race conditions.
- Verify that component-specific functionality continues working after changes.

## 9. Responsive Design and UI/UX

Support the following screen sizes:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Design requirements:

- Follow the existing visual identity.
- Prioritize mobile responsiveness.
- Avoid horizontal scrolling.
- Maintain readable typography.
- Ensure interactive elements are touch-friendly.
- Provide appropriate hover, focus, and active states.
- Use subtle animations where appropriate.
- Maintain sufficient color contrast.
- Avoid excessive animations and visual clutter.

## 10. Forms and User Interactions

Forms and interactive functionality should follow these standards:

- Use semantic HTML form elements.
- Implement appropriate client-side validation.
- Provide meaningful validation messages.
- Include loading, success, and error states.
- Prevent accidental duplicate submissions.
- Ensure keyboard accessibility.
- Handle failed submissions gracefully.
- Never show success messages before confirming successful submission.

For customer enquiries, maintain reusable functionality that can support future WhatsApp, email, API, or backend integrations.

## 11. Future Backend Integration

The website may introduce backend functionality as requirements grow.

Potential integrations include:

- Supabase.
- Firebase.
- REST APIs.
- Serverless functions.
- Third-party form services.

Guidelines:

- Keep API communication separate from UI logic.
- Centralize reusable API and data-handling functions.
- Never expose private API keys or backend secrets in client-side code.
- Use appropriate authentication and authorization.
- Apply suitable database security policies.
- Handle network errors and invalid responses.
- Introduce backend services only when required.

## 12. Performance and SEO

- Optimize images before adding them.
- Prefer modern image formats where practical.
- Use lazy loading for below-the-fold images.
- Avoid unnecessarily large JavaScript and CSS files.
- Minimize external dependencies.
- Add meaningful page titles and meta descriptions.
- Use semantic heading structures.
- Maintain SEO-friendly content.
- Avoid unnecessary layout shifts.
- Prioritize mobile loading performance.

## 13. Accessibility and Security

Accessibility:

- Use semantic HTML.
- Provide labels for form controls.
- Maintain keyboard navigation.
- Ensure visible focus indicators.
- Use ARIA attributes only when appropriate.
- Provide meaningful interaction feedback.

Security:

- Never hardcode sensitive credentials.
- Do not rely exclusively on client-side validation.
- Validate and sanitize user inputs on the server.
- Use HTTPS.
- Avoid unsafe insertion of untrusted content.
- Apply appropriate backend access controls.

## 14. AI Agents and Skills Guidelines

The `.github/` directory contains project-specific AI instructions, agents, skills, and reusable prompts.

When working with agents and skills:

- Follow the repository-wide instructions in this file.
- Check whether an existing agent or skill is relevant before creating another.
- Prefer reusable skills for repeated technical knowledge and workflows.
- Use specialized agents for clearly defined responsibilities.
- Keep agent responsibilities focused and avoid overlapping responsibilities.
- Avoid duplicating project-wide rules inside every agent.
- Reference relevant skills from agent instructions when appropriate.
- Keep instructions beginner-friendly and understandable.
- Explain the purpose of newly introduced agents and skills.
- Do not create unnecessary agents or skills for one-time tasks.
- Update the project structure documentation whenever new reusable resources are introduced.

### Agent responsibilities

Agents should define:

- Their purpose.
- Their responsibilities.
- Their scope of work.
- Relevant skills to use.
- Expected output.
- Restrictions and boundaries.

### Skill responsibilities

Skills should contain reusable knowledge, such as:

- Coding conventions.
- Responsive design practices.
- Component development guidelines.
- Accessibility practices.
- Common implementation workflows.

Agents and skills must complement these repository-wide instructions rather than contradict them.

## 15. Development Workflow

Before implementing any request:

1. Understand the requirement.
2. Inspect relevant existing files.
3. Identify reusable components and functionality.
4. Check relevant agent and skill instructions.
5. Determine the smallest appropriate implementation.
6. Implement using existing project conventions.
7. Review for unintended changes.
8. Validate the affected functionality where practical.

Do not modify unrelated files or restructure the project unnecessarily.

## 16. Validation

For HTML, CSS, and JavaScript changes:

- Inspect the affected page using a local static server when practical.
- Check the browser console for errors.
- Verify relevant functionality.
- Check desktop and mobile layouts.
- Verify component loading and initialization.
- Ensure existing sections continue to work.

Do not invent build, lint, or test commands.

The project currently has no defined npm scripts. Do not introduce unnecessary testing frameworks or build pipelines.

Clearly explain what was and was not verified.

## 17. Git and Change Management

- Keep changes focused on the requested task.
- Do not modify unrelated files.
- Do not delete assets without checking their references.
- Explain important file changes.
- Highlight new dependencies and configuration requirements.
- Never commit, push, or deploy without explicit authorization.

## 18. AI Coding Assistant Behavior

- Inspect existing code before proposing replacements.
- Prefer simple, reusable, maintainable solutions.
- Avoid unnecessary abstractions and overengineering.
- Do not generate duplicate components or utilities.
- Follow the project's existing conventions.
- Ask questions only when essential requirements are unclear.
- Explain significant technical decisions briefly.
- Do not make unrelated improvements while implementing a request.
- Obtain approval before significant architectural changes.

## Primary Development Principle

Build a lightweight, professional, responsive business website using the existing technology stack.

Prioritize simplicity, reusability, accessibility, performance, and maintainability while keeping the architecture ready for future growth.