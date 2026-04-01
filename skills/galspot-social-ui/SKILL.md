---
name: galspot-social-ui
description: Use when designing, refining, or reviewing GalSpot mobile UI/UX, motion, visual hierarchy, feed or timeline surfaces, stories, DMs, profiles, onboarding, or the shared design system. This skill is for work that should feel premium, warm, private, women-first, and informed by the strongest product patterns from Instagram, Facebook, Hinge, and Tinder without cloning them.
---

# GalSpot Social UI

## When to use this skill

Use this skill for:

- mobile screen design or redesign in `apps/mobile`
- design-system work in `packages/design-system`
- timeline, feed, story, DM, profile, onboarding, or composer UX
- visual hierarchy, motion, spacing, typography, or icon decisions
- UX reviews where the question is "does this feel like a premium social app?"

Do not use this skill for:

- backend architecture
- database or API design
- admin-console UI unless the same mobile design principles are directly relevant

## Product truths to preserve

GalSpot is not a generic social app. Every UI decision should reinforce these truths:

- It is a women-only private network, not an open public platform.
- The main surface is the shared timeline inside the approved network.
- The app must feel safe, intimate, and aspirational at the same time.
- It should feel premium and current, not minimal to the point of blandness.
- Trust, privacy, identity, and emotional comfort matter as much as engagement.

If a design choice improves visual novelty but weakens trust or clarity, reject it.

## Grounding pass before designing

Before changing UI, inspect the current implementation:

1. Read `packages/design-system/src/index.tsx`.
2. Read the relevant route in `apps/mobile/app`.
3. Read the relevant feature screen in `apps/mobile/src/features`.
4. Check whether the change belongs in shared tokens/primitives or only in one screen.

Do not start with one-off screen styling if the pattern will repeat.

## Design direction

The visual language should combine:

- **Instagram lessons**: fast content scanning, strong media framing, good avatar/story affordances, clean social chrome
- **Facebook lessons**: readable conversation density, identity clarity, trustworthy post structure, app-wide public-within-network timeline behavior
- **Hinge lessons**: warm editorial tone, elegant card rhythm, emotionally intelligent whitespace, premium copy presentation
- **Tinder lessons**: thumb-friendly controls, strong primary actions, decisive card hierarchy, fluid transitions

Use these as pattern references, not as templates to copy.

Never ship obvious clones of another product's layout, proportions, or interaction gimmicks.

## Visual system rules

### Tone

- Favor warm neutrals and rich accents over cold grayscale or flashy neon.
- Keep surfaces soft and premium, not glassy for the sake of trendiness.
- Avoid loud gradients unless they add atmosphere without hurting readability.

### Typography

- Prioritize hierarchy and mood, not just legibility.
- Timeline and profile surfaces should feel editorial, not dashboard-like.
- Use strong headings sparingly so they keep impact.
- Body copy must stay easy to read in dense social contexts.

### Spacing and shape

- Prefer consistent spacing steps over ad hoc pixel values.
- Use generous card padding where emotional or conversational content is central.
- Roundness should feel intentional and soft, but not toy-like.

### Motion

- Motion must clarify focus, state change, or emotional polish.
- Prefer subtle entrance and sheet transitions over constant animation noise.
- Keep most transitions in the fast-to-medium range.
- Use spring motion for cards and sheets, but avoid bouncy novelty.

### Icons

- Use `lucide-react-native` consistently.
- Icons should support scanability, not dominate the composition.
- Prefer recognisable interaction patterns over decorative icon experiments.

## Surface-by-surface guidance

### Timeline

The timeline is the heart of the product.

- Make text-first posts feel premium, not secondary to media.
- Keep author identity obvious and trustworthy.
- Composer access should be immediate from the home surface.
- Show engagement affordances, but do not let them overpower the post itself.
- Design for dense reading with enough breathing room to avoid fatigue.

Timeline posts should feel like:

- a trusted closed-network conversation
- expressive and current
- easy to skim, but rewarding to read

Timeline posts should not feel like:

- an enterprise feed
- a news app
- a bland card list copied from template UI kits

### Following feed

- Treat the feed as more visual and intimate than the global timeline.
- Let media lead the card, with lighter chrome and cleaner interaction framing.
- Keep the emotional tone polished and lifestyle-adjacent without drifting into luxury-brand parody.

### Stories

- Story entry points must be glanceable and tappable.
- Ring, seen-state, and active-state design should be legible at a glance.
- Story chrome should stay lightweight so content remains central.

### DMs

- DMs should feel private and calm, not busy.
- Unread state, delivery state, and composer state must be immediately understandable.
- Use quiet surfaces and restrained color so conversations feel personal.

### Profile

- Profiles should balance aspiration with trust.
- Identity, privacy posture, and relationship context should be readable quickly.
- Stats and verification cues must support confidence, not vanity clutter.

### Onboarding and trust flows

- Camera, consent, and verification screens must feel reassuring and precise.
- Explain why trust steps exist in plain language.
- Remove ambiguity from primary actions.
- Never style safety-critical flows in a playful or unserious way.

## Design-system implementation rules

- `packages/design-system` is the source of truth for reusable mobile UI primitives.
- If a pattern will appear in two or more places, move it into the design system.
- Update tokens first when the change is systemic.
- Add reusable primitives before duplicating screen-local styling.
- Keep token naming semantic enough to survive theme changes.

Good reasons to update the design system:

- repeated card shells
- repeated story/avatar treatments
- recurring sheet or modal layouts
- shared type scale or spacing changes
- cross-screen accent, surface, or border behavior

Bad reasons to update the design system:

- one-off experiments
- isolated placeholder copy changes
- random per-screen color impulses

## UX quality bar

Every design pass should improve these:

- first-glance clarity
- thumb reach and interaction comfort
- visual hierarchy
- emotional tone
- trust and privacy signaling
- distinctiveness from generic template apps

Reject designs that are:

- too sterile
- too dark by default without a product reason
- too purple or gradient-heavy
- too visually noisy
- too dependent on tiny labels or weak contrast
- over-animated

## Default execution workflow

When asked to design or refine a screen:

1. Identify the primary user intent on that screen.
2. Decide whether the screen is text-first, media-first, or action-first.
3. Lock hierarchy before styling.
4. Adjust tokens and reusable primitives if the pattern is recurring.
5. Apply screen-specific composition and motion.
6. Review against trust, clarity, and thumb ergonomics.
7. Verify the result still fits GalSpot's private premium identity.

## Review checklist

Before finishing a UI change, confirm:

- Does the screen immediately communicate what matters most?
- Does it feel like a premium social product instead of a starter template?
- Is the timeline still clearly the main social surface when applicable?
- Are trust and privacy cues visible where they matter?
- Are the primary actions reachable and obvious on mobile?
- Is motion purposeful rather than decorative?
- Did reusable changes land in the design system instead of getting duplicated?

## When to ask for user input

Ask only when the decision materially changes the output, such as:

- brand color direction
- how bold or restrained the motion should be
- whether a surface should be text-first or media-first
- how aspirational versus conversational the tone should feel
- whether a feature should feel intimate, playful, or serious

If the user has not specified these, default to:

- warm premium palette
- moderate motion
- editorial text hierarchy
- thumb-friendly interaction zones
- trust-first UX

