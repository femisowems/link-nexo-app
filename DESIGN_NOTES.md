# Link-Nexo Design Notes

## Core philosophy
Link-Nexo is built with a **content-first** and **mobile-first** approach:
reduce friction between a visitor and the links they came for, with a calm
slate-and-violet look. The product is in beta, and the interface only
presents features that exist today; planned work is labelled as roadmap.

## Architecture decisions

### Framework and styling
- **Next.js App Router** (Next.js 16): server components handle data
  fetching for public profiles (`/[handle]`); client components cover the
  interactive dashboard.
- **Tailwind CSS v4**: utility-first styling with theme colours defined as
  CSS variables in `globals.css`, which makes light/dark themes and accent
  colours straightforward.
- **Settings store**: appearance, link-behaviour, and accessibility
  preferences are kept in a small client store and persisted per profile.

### Component structure
- **Atomic-ish components**: `LinkCard` renders and edits one link,
  `LinkList` owns ordering and drag-and-drop, `ProfileHeader` and
  `SocialRow` render the top of a profile.
- **Every link is a normal link**: links render the same way in the
  dashboard, on the public profile, and in website mode. There are no
  special card types in the interface.
- **Inline editing**: the dashboard edits titles, subtitles, and URLs in
  place, so what you see is close to what visitors get.

### Performance and interactions
- **Framer Motion** for hover/tap micro-interactions and layout animation
  while reordering.
- **dnd-kit** for pointer, touch, and keyboard drag reorder of links and
  socials.

### Accessibility
- Semantic landmarks (`nav`, `ul`, `li`, links and buttons) for screen
  readers.
- `focus-visible` rings on interactive elements.
- Settings for reduced motion, high contrast, and larger text.

## Roadmap (not built yet)
- **Analytics**: click counts per link, presented honestly once measured.
- **Newsletter / lead capture** and **email sequences**.
- **Custom domains** for profile addresses.
- **Embeds and integrations** on the profile page.

## Sample data
New profiles are seeded with labelled sample links (`src/data/mock-data.ts`)
so the editor is not empty. Sample links say they are samples and point at
example addresses; users edit or delete them.
