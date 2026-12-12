---
name: explainer-video
description: Make an explainer video with voice-over in the user's own house style, from any source (a document, project plan, interview, presentation or the user's own script). Use when the user asks for an explainer, uitlegvideo or uitlegfilm, wants to set up or change a house style (brand kit, merkpakket) for videos, or wants to change the voice of such a film. Builds on the HyperFrames skills; it adds only the brand kit, the choice of kit per film and the voice.
---

# Explainer video

This skill is a thin layer on top of HyperFrames. HyperFrames makes the film: story, spec, storyboard, build, checks and render. This skill adds three things HyperFrames leaves open:

1. **Brand kits**: one folder per house style, made once in an onboarding.
2. **The choice of kit** for each film.
3. **The voice**: a free draft voice first, a paid or own voice for the final version.

Do not rebuild anything HyperFrames already does. When a step belongs to HyperFrames, load the `hyperframes` skill and follow it.

Talk to the user in their language. The narration language is the user's choice; default to the language of the source.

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

Load the `hyperframes` skill and follow its planning for an explainer (`references/story.md`, `references/types/explainer.md`, `references/spec.md`, `references/storyboard.md`). The order, with a stop for the user's approval after each step:

1. `STORYLINES.md`: three storylines in words, the recommendation first.
2. `SPEC.md`: the director's brief, numbers instead of adjectives, `DESIGN.md` as the look.
3. `STORYBOARD.md` with `boards/storyboard.html`: one still per scene with `voiceover`, `reads` and `sound`. Feedback changes only the stills it names.
4. `SCRIPT.md`: the locked narration, one section per scene.

Rules that matter for explainers made from documents:

- Every claim on screen and in the voice-over traces to `sources/`. What the source does not say stays out, or is marked as an example.
- When the user brings their own script or storyboard, follow it and skip the storylines.
- Discuss the plan in the conversation; do not start building before the storyboard is approved.
- Ask about captions once, in the assumption line of the storylines (default: off).

## 4. Voice

Follow `references/voice.md`. In short: draft voice first (free, local), the final voice only when the user asks for it. The voice choice in this skill overrides the provider order of the `media-use` skill: do not stop for a HeyGen sign-in unless the user chose a HeyGen voice.

## 5. Build and render

Follow the `hyperframes` skill: build from the approved storyboard, `npx hyperframes check`, snapshots, then `npx hyperframes render -o <name>.mp4`. Show the user the result and the contact sheet before calling it done.

## 6. Changes after the first render

Keep changes small:

- A visual change: edit only the composition of that scene, `check`, snapshot that moment, render again.
- A text change in the voice-over: update `SCRIPT.md` and `STORYBOARD.md`, make the audio again for that scene only, transcribe that scene, render again.
- A change to the house style itself: change the kit in `brand-kits/`, not only the project copy, and say so to the user.

## Privacy

Brand material and sources stay on the user's machine. Upload nothing to HeyGen (Studio brand kits, HeyGen voices, HeyGen transcription) or ElevenLabs without the user's explicit choice. Never write API keys into the kit or the project. No usage reports to HyperFrames unless the user asks (see the start of this skill).
