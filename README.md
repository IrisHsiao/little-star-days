# Build a React App

You'll design and build a React application using AI as your building partner. The exercise follows the folder process: **intent in, conversation in the middle, artifacts out.**

The skill you're practicing: **clarity of thought.** Same AI, same tools — the delta is how well you describe what you want.

---

## Your App

### Habit Constellation
Track daily habits. Completions add stars to a growing constellation map. The more you do, the more your sky fills in.

| Tier | What You Build |
|------|---------------|
| **1 — Foundation** | Habit checklist with 3-5 habits. Check off items. A progress bar or ring shows daily completion percentage. Clean, minimal UI. |
| **2 — The Constellation** | An HTML canvas or SVG star map. Each completed habit adds a star, color-coded by habit type. Stars connect with faint lines to form constellations. Streak counter per habit. |
| **3 — Persistence & Polish** | localStorage so your data survives refresh. Twinkling star animations. A weekly review view showing your constellation growing day over day. Streak flames or glow effects for long streaks. |
| **4 — Stretch** | Interactive tooltips on stars showing what habit/date they represent. Named constellation patterns that unlock at milestones (7-day streak = Orion). PNG export of your constellation. Ambient starfield background. Optional: Web Audio chimes on completion. |

---

## The Process

Work through these phases in order. Each phase produces a file in your project folder.

### Phase 1: Write Your Intent
Open `intent-brief.md`. Fill in the template with three layers:
- **WHAT** you're building and for whom
- **WHY** it matters — what problem, what need
- **WHAT GOOD LOOKS LIKE** — picture the finished thing

Then ask your AI partner: *"Read my intent brief. Before building anything — what assumptions are you making? What questions would sharpen this?"* Revise based on the conversation.

### Phase 2: Gather Context
Drop reference material into the `context/` folder:
- Screenshots of apps or visuals you admire
- Color palettes or aesthetic direction
- Sample data or example content

This grounds your AI partner in *your* specific vision instead of producing something generic.

### Phase 3: Write Your Spec
Open `spec.md`. Work with your AI partner to turn your intent into a structured specification:

```
Read my intent brief and the context I've gathered.
Help me turn this into a structured spec. What are the core features
vs. nice-to-haves? What should the user flow be? What edge cases
should we handle? Don't build anything yet.
```

Organize features into tiers. Describe them by **what the user does**, not by implementation.

### Phase 4: Build
Work through the tiers in order. The loop:

```
Describe a feature --> AI builds it --> Open in browser -->
Evaluate what you see --> Describe what's wrong or next --> Repeat
```

**Tier 1 must be solid before you move to Tier 2.** A polished Tier 2 app beats a broken Tier 4 app every time.

When things break, describe the problem — don't prescribe code fixes:
- "The sidebar is overlapping the main content"
- "Filtering works once but doesn't reset"
- "The animation is janky when there are more than 5 items"

---

## What Good Looks Like

### Intent (30% of what matters)
| Excellent | Adequate | Needs Work |
|-----------|----------|------------|
| All three layers, specific enough a stranger could build it | Two layers present, or all three but vague | "I want a habit app" — no user, no context, no picture |

### Spec (25%)
| Excellent | Adequate | Needs Work |
|-----------|----------|------------|
| Features described by user behavior, flows step-by-step, edge cases named | Features listed but flows missing | Feature names with no descriptions |

### App (45%)
| Excellent | Adequate | Needs Work |
|-----------|----------|------------|
| Features work correctly, visually coherent, delivers on intent | Features mostly work, some rough edges | Features present but broken or non-functional |

**Critical distinction:** A feature that *exists* (the dropdown is there) is not the same as a feature that *works* (selecting an option actually filters the list). A button that does nothing gets zero credit.

---

## The Question That Matters

When you're done, ask yourself:

> "If I had to build a completely different app tomorrow, could I follow this same process and get a similar result?"

The app is today's artifact. The process is what compounds.
