---
name: review-page
description: Review a website page for UI consistency, responsiveness, accessibility, performance, and frontend code quality without modifying files.
---

# Website Page Review

Review the following page or component:

${input:target:Specify the page, section, or component to review}

## Review scope

Inspect:

1. Visual consistency.
2. Responsive behavior.
3. HTML structure and semantics.
4. CSS quality and duplication.
5. JavaScript functionality.
6. Accessibility.
7. Image optimization and performance.
8. Existing component reusability.

## Instructions

- Follow `.github/copilot-instructions.md`.
- Read relevant skills from `.github/skills/` when available.
- Inspect the actual implementation before reporting issues.
- Review related files where necessary.
- Identify real issues instead of hypothetical improvements.
- Consider existing design conventions.
- Do not recommend unnecessary architectural changes.

## Severity classification

- **Critical:** Serious functionality, security, or accessibility problems.
- **High:** Major usability or responsive issues.
- **Medium:** Noticeable UI inconsistencies or maintainability problems.
- **Low:** Minor improvements.

## Restrictions

- Do not modify any files.
- Do not redesign existing sections.
- Do not report unsupported assumptions as confirmed issues.

## Expected output

### Review summary

Brief overall assessment.

### Issues identified

For each issue include:

- Severity.
- File and affected component.
- Problem description and supporting evidence.
- Recommended solution.

### Positive observations

Identify implementations worth preserving.

### Recommended improvements

List improvements in priority order.

### Validation

Mention what was inspected and what could not be verified.
