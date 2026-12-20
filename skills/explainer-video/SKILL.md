---
name: explainer-video
description: Make an explainer video with voice-over in the user's own house style, from any source (a document, project plan, interview, presentation or the user's own script). Use when the user asks for an explainer, uitlegvideo or uitlegfilm, wants to set up or change a house style (brand kit, merkpakket) for videos, or wants to change the voice of such a film. Use HyperFrames for planning, shot direction, animation, review and delivery. Adds brand selection, reference comparison and continuous narration, including ElevenLabs voice consistency across slides.
---

# Explainer video

This skill is a thin layer on top of HyperFrames. HyperFrames makes the film: story, spec, storyboard, build, checks and render. Use this skill to bring the following inputs to that workflow:

1. **Brand kits**: one folder per house style, made once in an onboarding.
2. **The choice of kit** for each film.
3. **The voice**: a free draft voice first, a consistent final narration from the chosen provider or recording.
4. **Reference and review criteria**: the specific actions and changes of focus the viewer needs to follow.

Do not rebuild anything HyperFrames already does. Start with the installed `hyperframes` skill. Follow its current work loop, CLI launcher, specialist routing, project history, review, preview and delivery rules. Commands here use its shorthand. These notes add explainer-specific checks inside that workflow. Use HyperFrames for all timing, composition and rendering. Keep the user's privacy, provider and approval choices throughout.

Talk to the user in their language. The narration language is the user's choice; default to the language of the source.

For a no-credit or offline request, skip ElevenLabs entirely, including setup, account checks, auditions and automatic fallback. For planning or testing only, stay local and do not generate paid media. Respect a narrower provider restriction even when a kit already selects that provider.

## Before the first film

If `$EXPLAINER_VIDEO_HOME/brand-kits/` (default `~/ExplainerVideo/brand-kits/`) does not exist yet, or the `hyperframes` skill or `npx hyperframes doctor` fails, run the setup in `references/setup.md` first. It installs what is missing (HyperFrames skills, tools), turns usage reports off, and sets up the draft voice and, if the user wants it, ElevenLabs.

Usage reports stay off by default: prefix every `npx hyperframes` command with `HYPERFRAMES_NO_TELEMETRY=1` and skip the usage note of the `hyperframes` skill, unless the user asks to send them.

## 1. Choose the house style

List the folders in `brand-kits/`.

- **None:** run the onboarding in `references/onboarding.md`, then continue.
- **One:** confirm it in one line ("Huisstijl: <name>").
- **Several:** ask which one this film gets. Offer "new house style" as an option.

## 2. Set up the project

1. `npx hyperframes init <slug> --non-interactive --skip-skills`, with `--resolution` when the user wants another format than 1920x1080.
2. Copy the kit into the project root: `DESIGN.md` to the root, the kit's `assets/` into the project's `assets/` (same relative paths, so the paths in `DESIGN.md` keep working), and `pronunciation.json` and `voice.json` to the root.
3. Put the source material in `sources/` in the project, so every claim can be traced back.

## 3. Plan the film with HyperFrames

Follow HyperFrames planning for an explainer (`references/story.md`, `references/types/explainer.md`, `references/spec.md`, `references/storyboard.md`). If given a reference film, follow HyperFrames reference guidance. Inspect corresponding moments locally, including the transitions. Record in the spec which techniques to carry over (e.g. recurring objects, emphasis, pacing) and how to check them. Match by spoken idea when versions differ. The current source governs facts and the chosen kit governs design.

Use these milestones when applicable, with approval after each unless the user has chosen another review cadence.

1. `STORYLINES.md`: three storylines in words, the recommendation first.
2. `SPEC.md`: use the chosen `DESIGN.md`, specify measurable direction and plan the shots within each narration scene. A scene groups the script and audio for editing. A shot gives the viewer one thing to understand. When the question changes, give the next idea the space it needs. Keep a diagram in place while it helps the viewer compare or follow a change.
3. `STORYBOARD.md` with `boards/storyboard.html`: one still per shot, grouped by narration scene. Use the HyperFrames storyboard format. Map each shot to its spoken phrase in `voiceover`, give each `reads` entry a time window and a visible result, and include `sound`. Describe what stays, changes or leaves in the handoff. Revise the shots named in feedback and check their handoffs.
4. `SCRIPT.md`: the locked narration, one section per scene. Map shots back to this text. A slide, shot or scene boundary does not require a separate voice generation.

Rules that matter for explainers made from documents:

- Every claim on screen and in the voice-over traces to `sources/`. What the source does not say stays out, or is marked as an example.
- When the user brings their own script or storyboard, follow it and skip the storylines. Preserve the requested actions when breaking it into shots. For example, if the board says a file changes destination, show the file taking the new route and arriving. A destination label alone loses the explanation.
- Discuss the plan in the conversation and respect the storyboard approval step before animation.
- Confirm any open caption choice once during planning (default off), including when starting from a supplied script.

## 4. Voice

Follow `references/voice.md`. In short: draft voice first (free, local), the final voice only when the user asks for it. Use HyperFrames `media-use` for audio. Supply any external take (including ElevenLabs) as a recording through its documented audio input. Keep the same narrator across shots. Follow the selected provider's setup only when needed. Never silently change providers.

## 5. Build and render

Follow the `hyperframes` build and review workflow. Mark the important changes of focus for the HyperFrames review (`data-beat` where supported). Align the approved shots and their reading windows to the actual voice cues. Update timings after a voice change.

Before repeating a layout across the film, build the most demanding multi-shot scene and review its timing at normal speed or with timed frame sequences. Check that the focal point follows the narration and earlier details fade or leave once they stop helping. Carry fixes into similar scenes.

Run `npx hyperframes check --json` and the HyperFrames visual review with `npx hyperframes snapshot --review` (`references/review.md` in that skill). Compare the shots to the approved storyboard, including actions in the prose. Inspect before, during and after each key action. Check the sequence without narration or captions against the intended reads. For a comparison, check the labels, scale and conclusion together at viewing size. Fix missing actions or misleading intermediate states even when the technical checks pass.

Follow the HyperFrames preview and approval steps. When delivery is authorized, render with `npx hyperframes render -o <name>.mp4`. Spot-check the critical moments in the exported film. Record timecodes, mismatches and fixes or unresolved deviations in `REVIEW.md`. Show the user the result and the contact sheet.

## 6. Changes after the first render

Keep changes small:

- A visual change: edit the affected shots in their source, check their handoffs and repeat the relevant review before rendering again.
- A text change in the voice-over: update `SCRIPT.md` and `STORYBOARD.md`, follow the pickup procedure in `references/voice.md`, realign the affected shots and captions, then check downstream sync before rendering again.
- A change to the house style itself: change the kit in `brand-kits/`, not only the project copy, and say so to the user.

## Privacy

Brand material and sources stay on the user's machine. Upload nothing to HeyGen (Studio brand kits, HeyGen voices, HeyGen transcription) or ElevenLabs without the user's explicit choice. Never write API keys into the kit or the project. No usage reports to HyperFrames unless the user asks (see the start of this skill).
