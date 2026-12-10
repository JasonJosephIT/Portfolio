---
status: active
progress: real 7-project lineup and resume sync in PR (feat/marketable-portfolio-sync); project demo videos pending
next_date: 2026-11-03
updated: 2026-12-10
---

# Portfolio status

## Now
- 2026-12-09: Resume page gaps closed on branch `ao/game-assets/resume-sections` (pushed 2026-12-10, no PR yet): grouped skills, Interests section, Community and Skills nav links, email and LinkedIn in the contact card.
- 2026-11-30: feat/marketable-portfolio-sync adds the tracked curated bundle `content/curated/` (7 real projects, hiring-manager order) used whenever the Open Thoughts pull has no projects, removes the reviewed-only gates, and syncs the resume.
- PRs #14 (explorer + enrichment + design pass), #16 (demo-video slot per project) and #15 (bay backdrop) are merged to main; PR #12 merged and PR #13 closed. The 16 chat tests still cannot run locally (Playwright cache lacks chromium_headless_shell-1234); they pass in CI.
- Herculean demo draft (30 s, voiced) done 2026-11-02 at /private/tmp/claude-501/gen/herculean-demo-draft.mp4; shots 2, 3, 5 are still pans because the Comfy spend gate ($10 default) ran out.
- Demo drawings and videos: one orchestrator drawing done (scratchpad, 2026-11-02). Higgsfield balance 2.08 credits; a Seedance 2.5 clip costs 35.

## Next
1. Jason tops up Higgsfield credits (budget about $15, up to $20). Then: drawings for the other demos, then short Seedance 2.5 videos from them, product-demo style aimed at engineers.
2. Hercules: Jason is making his own drawing. Use it as the video input.
3. Aristocrat: reuse the existing design and the phone demo as video input. Design found 2026-11-02: `~/.ao/data/artifacts/aristocrat-2/art` (hero, seal, wax, logo) plus `design-direction.md`. Phone demo still to locate.
4. Know Your Vote: capture screens from https://knowyour.vote (done, scratchpad `shots/kyv/`), then video.
5. Apply the content edits below to the Open Thoughts drafts (they are not published; the public feed has 0 records).

## Decisions (newest first)
- 2026-12-09: Public resume contact: jasonjosephit@gmail.com and https://www.linkedin.com/in/jasonjosephit/. Skills are grouped (Consulting & delivery, Applied AI, Languages & data, Cloud) via `skill_groups` in `src/data/resume.json`; bundle skills not in a group show under "More" (Jason).
- 2026-11-30: WGU B.S. IT and M.S. IM show as in progress (expected Jun 2028), never as held; engineering-workflow repo confirmed public, safe to link (Jason).
- 2026-11-30: Jason dropped the zero-fabricated-claims rule across the board: any claim Jason entered is first-class content. Complete draft sections now ship; resume career copy always renders. Lineup order: Holson's, Ares, Know Your Vote, Chazak, Aristocrat, Output Engine, Herculean. Lockheed and the CRM vendor stay out per Jason's earlier rules.
- 2026-11-22: consolidated leftover branches via consolidate/2026-11-22, reviewed by Fable. Merged the two STATUS entries from the ui-visual-appeal local branch; skipped deploy-built-site, portfolio-remove-editor and spike/open-thoughts-feed as superseded; the four wip snapshot branches stay unmerged. Details in CONSOLIDATION-2026-11-22.md.
- 2026-11-02 Final cuts: Aristocrat drops the seal and salon shots and ends on the logo with "aristocrats of thought"; Herculean tagline is "Designed for your greatest tasks." Web copies in /private/tmp/claude-501/gen/ship/; handed to the demo-slots session to replace PR #16 placeholders (no merge or deploy without Jason).
- 2026-11-02 Aristocrat final cut built from aristocrat-2 assets: /private/tmp/claude-501/gen/aristocrat-final.mp4 (60 s, 1080p; Veo 3.1 hero/busts/seal, Kling 3.0 Pro salon/map, real app screens, GPT cedar voice, existing closing). A Herculean cut also exists at /private/tmp/claude-501/gen/herculean-final.mp4 but Jason asked for Aristocrat only for now.
- 2026-11-02 Herculean script names SOC 2 only (Jason's call; replaces keeping GDPR and HIPAA).
- 2026-11-02 Herculean script v2 from Jason's notes (compliance at AI speed; load and compliance in one layer; Iolaus model for continuous observability and verification; evidence as proof; SOC 2, GDPR, HIPAA): /private/tmp/claude-501/gen/vo-he2.txt. The public README only claims SOC 2 readiness and says it does not certify.
- 2026-11-02 Aristocrat demo v1 rejected. New script from Jason's notes (AI-augmented learning; methods of the best places of thought; teacher-student-observer training loop; low cost, many regions; "aristocrats of thought"), draft at /private/tmp/claude-501/gen/vo-ar2.txt. Jason is adding UI and product reference images to ~/.ao/data/artifacts.
- 2026-11-02 Aristocrat demo made on Comfy only (6 frames + 6 Kling clips, $3.48) with the GPT cedar voice: /private/tmp/claude-501/gen/aristocrat-demo.mp4 (44 s). Frames are drawn from the design art, not real app screens. Herculean cut left as is.
- 2026-11-02 Herculean demo: Veo 3.1 shots and the GPT "cedar" voice (OpenRouter). Latest cut /private/tmp/claude-501/gen/herculean-demo-veo.mp4. OpenRouter key hit its $20 weekly limit (resets 2026-11-09); shots 1 and 5 are not on Veo yet. ElevenLabs is blocked by an unpaid invoice.
- 2026-11-02 Demo videos: storyboard and build them with ComfyUI (comfy-bridge), not one-off OpenRouter clips. Herculean video (not Hercules): 30-40 s, voiced, about using the AI model and how it supports compliance, not training. OpenRouter spend so far about $6.47 (Aristocrat test clips plus 4 Herculean crest clips).
- 2026-11-02 Know Your Vote: no eval results. Instead describe the eval process for the news intake, and that Jason set the standard through iterative review and verification.
- 2026-11-02 It is Know Your Vote, not "Kylene" (a dictation error).
- 2026-11-02 Outcome for the agent orchestrator: point to the projects it was used to build (Hercules, Know Your Vote, Aristocrat) as the evidence. Know Your Vote has a separate code path because it is a course. Do not explain every use case; most are private.
- 2026-11-02 No limits section where there is no data (Hercules and others). Hercules: add one short sentence on the release plan; leave out the link if none exists yet (Jason to get it).
- 2026-11-02 Remove any reflection that mentions signing in, tokens or putting something in chat.
- 2026-11-02 "Iolas" belongs to Hercules, not to Jason's code path. Do not include that gap. Training runs: not confirmed, leave out unless Jason supplies them.
- 2026-11-02 Demo videos: use the quick-generate skill or a custom Higgsfield job; Seedance 2.5 is fine; drawing first, then video from it.
- 2026-10-22 Combined the explorer branch with PR #12 on one branch rather than merging them separately.

## Open items / waiting on
- Higgsfield credits (Jason).
- Hercules drawing: Jason's own is pending; AO has crest/hydra art to start from (`~/.ao/data/artifacts/hercules-platform-10`).
- Hercules release-plan link, if one exists (Jason).
- Close PR #9 (Pages deploy of the old static site; superseded by the Astro site on Cloudflare Workers Builds) (Jason).
- GitHub Pages is still switched on: its `pages-build-deployment` run fails on every push to main. Turn Pages off in the repo settings (Jason).
- Four `wip/*-2026-11-22` snapshot branches are kept on origin, unmerged (see CONSOLIDATION-2026-11-22.md). Jason decides whether to keep them.

## Idea Shelf
- Photography page with the sliding panel explorer (see docs/photography-sliding-bookmark.md in the Astro checkout).
