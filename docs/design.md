---
name: Jason Joseph, single page
description: A quiet black-and-white single-page portfolio, toned like an old silver-gelatin print. Charcoal, graphite, ash, fog and silver; a book-cover hero; one scroll chapter per project.
source: "Measured from Jason's reference photograph (2026-12-31): six neutral tones, zero saturation; silver #cecece ground, charcoal #242424 text (9.86:1)."
colors:
  primary: "#242424"
  secondary: "#cecece"
  accent: "#5e5e5e"
  bg: "#cecece"
  surface: "#aaaaaa"
  surface-dark: "#242424"
  text: "#242424"
  text-muted: "#474747"
  text-on-dark: "#cecece"
  text-on-dark-muted: "#aaaaaa"
  charcoal: "#242424"
  graphite: "#5e5e5e"
  ash: "#7c7c7c"
  pewter: "#919191"
  fog: "#aaaaaa"
  silver: "#cecece"
  hairline: "rgba(36, 36, 36, 0.12)"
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

One page that says, plainly, what Jason builds, why, how far along each project is, and where to see it. Toned like an old black-and-white photograph: no hue at all, only the six tones measured from Jason's reference photo. The whole page is the book cover: Jason's own line-art picture fills the first screen (16:9 on wide screens, 2:3 on phones) with his name set like a book title, every section sits on the same charcoal ground, and the picture's energy lines run on behind all of them to the footer. The lines are glowing ribbons of braided strands with px-sized S-curves (never stretched to fit the page height), and they dim behind text to keep it at 4.5:1 or better. Archetype: Sage (calm authority, earned by real evidence).

## Colours

Six tones from the reference photo, zero saturation. No accent hue: emphasis comes from contrast, weight and scale.

| Role | Hex | Use |
|---|---|---|
| silver / bg | #cecece | Light ground (the photo's background) |
| fog / surface | #aaaaaa | Light panels, rules on dark |
| pewter | #919191 | Decorative fills, large numerals on light |
| ash | #7c7c7c | Decorative only, never small text |
| graphite / accent | #5e5e5e | Rules, progress rail, large labels |
| charcoal / text | #242424 | Text on light; ground of dark chapters |
| text-muted | #474747 | Secondary small text on silver (AA) |
| text-on-dark | #cecece | Text on charcoal; #aaaaaa for secondary |

Chapters alternate light (silver) and dark (charcoal), like a contact sheet.

## Typography

Fraunces for display and headlines (soft optical serif), Instrument Sans for body and labels. Labels in tracked caps. Two families only.

## Motion

Apple-style scroll storytelling: each project is a pinned or sticky scene where the title arrives, then "what it is", "why", "current stage" and "where to find it" reveal in order as the reader scrolls, then the scene releases to the next project. Motion is scroll-linked and calm (opacity, translate, scale, clip); nothing bounces. `prefers-reduced-motion` shows every scene fully, without movement.

## Voice

First person, plain, specific. Real numbers from the content sheet only. No invented metrics, testimonials or logos.
