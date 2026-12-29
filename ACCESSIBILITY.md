# Accessibility

Link-Nexo is a link-in-bio profile builder maintained by StarterDev.
Public profile pages are often the first thing a visitor sees, so they —
and the dashboard used to build them — should work for everyone.

## Our target

We aim to meet **WCAG 2.2 Level AA** across the public profile pages and
the signed-in dashboard. That means, in practice:

- Everything interactive is reachable and usable with a keyboard alone,
  with a visible focus indicator.
- Controls have accessible names, and images that carry meaning have
  text alternatives.
- Text meets AA contrast ratios in both light and dark themes.
- Layouts hold up at 200% zoom and on narrow screens without horizontal
  scrolling or clipped content.
- Motion respects `prefers-reduced-motion`, and profile preferences
  include reduce-motion, high-contrast, and larger-text options that
  public pages honour.
- Forms label every field and describe errors in text, not colour alone.

## Known limitations

This is a small, actively developed project, so some areas may not meet
the target yet. Drag-and-drop reordering in the dashboard is an area we
keep testing with keyboard and screen-reader users. Known gaps are
tracked as bugs in the issue tracker, not accepted as permanent.

## Reporting an accessibility problem

Accessibility reports are treated as bugs. Please open an issue with the
bug-report template:
<https://github.com/femisowems/link-nexo-app/issues/new/choose>

Include:

- The page or screen where it happens (a public profile URL is fine)
- What you were trying to do and what went wrong
- Your assistive technology and browser (for example, "NVDA with
  Firefox", "VoiceOver on iOS", or "keyboard only")

If a barrier stops you using Link-Nexo entirely, say so in the issue
title so it can be prioritised.

## For contributors

If your change touches UI, check keyboard order, focus visibility,
accessible names, and contrast before opening a pull request, and note
in the pull request how you checked. See
[CONTRIBUTING.md](CONTRIBUTING.md) for the full workflow.
