---
name: Jason Joseph, single page
description: A calm, warm single-page portfolio. Ivory Buff tan paper, Olive Green sage, Slate ink, one Raw Sienna accent. Each project gets its own scroll scene.
source: "Sanzo Wada, A Dictionary of Color Combinations, combination #243 (Raw Sienna, Ivory Buff, Olive Green, Slate Color)"
colors:
  primary: "#6b7140"
  secondary: "#ebd3a2"
  accent: "#bb7125"
  bg: "#f5ecd7"
  surface: "#ebd3a2"
  surface-sage: "#dfe0c8"
  text: "#34454c"
  text-muted: "#5d6a6c"
  sage: "#6b7140"
  sage-soft: "#a9ad86"
  sienna: "#bb7125"
  sienna-ink: "#8a4f16"
  slate: "#34454c"
  hairline: "rgba(52, 69, 76, 0.10)"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.75rem, 7vw, 5.5rem)"
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(1.75rem, 3.6vw, 2.75rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.12em"
rounded:
  sm: "6px"
  md: "12px"
  lg: "20px"
  full: "999px"
spacing:
  unit: "8px"
  section: "clamp(6rem, 14vh, 10rem)"
---

# Jason Joseph: single-page portfolio

## Overview

One page that says, plainly, what Jason builds, why, how far along each project is, and where to see it. Warm and quiet, like good paper: tan ground, sage as the main colour, slate for words, Raw Sienna used once per view at most (the main link or the stage marker). Archetype: Sage (calm authority, earned by real evidence).

## Colours

| Role | Hex | Use |
|---|---|---|
| bg | #f5ecd7 | Page ground, a light tint of Ivory Buff |
| surface | #ebd3a2 | Ivory Buff panels and cards |
| surface-sage | #dfe0c8 | Alternate panel, a pale sage |
| primary / sage | #6b7140 | Olive Green: headings accents, rules, active states, project numbers |
| sage-soft | #a9ad86 | Decorative fills only, never text |
| accent / sienna | #bb7125 | Raw Sienna: one accent per view (stage badge or main link), large text only |
| sienna-ink | #8a4f16 | Sienna for small text links (passes AA on bg) |
| text / slate | #34454c | All body text and headings |
| text-muted | #5d6a6c | Secondary text |

## Typography

Fraunces for display and headlines (soft optical serif), Instrument Sans for body and labels. Labels in tracked caps. Two families only.

## Motion

Apple-style scroll storytelling: each project is a pinned or sticky scene where the title arrives, then "what it is", "why", "current stage" and "where to find it" reveal in order as the reader scrolls, then the scene releases to the next project. Motion is scroll-linked and calm (opacity, translate, scale, clip); nothing bounces. `prefers-reduced-motion` shows every scene fully, without movement.

## Voice

First person, plain, specific. Real numbers from the content sheet only. No invented metrics, testimonials or logos.
