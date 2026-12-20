---
name: explainer-video
description: Make an explainer video with voice-over in the user's own house style, from any source (a document, project plan, interview, presentation or the user's own script). Use when the user asks for an explainer, uitlegvideo or uitlegfilm, wants to set up or change a house style (brand kit, merkpakket) for videos, or wants to develop or review its draaiboek, compare visual styles for the same scene, reuse animations or change its voice. Use the HyperFrames desktop app by default for planning, animation, review and delivery. Adds brand selection, reference comparison and continuous narration, including ElevenLabs voice consistency across slides.
---

# Explainer video

This skill is a thin layer on top of HyperFrames. HyperFrames makes the film: story, spec, storyboard, build, checks and render. Use this skill to bring the following inputs to that workflow:

1. **Brand kits**: one folder per house style, made once in an onboarding.
2. **Visual direction**: choose a kit and compare illustration and motion for one scene within that brand.
3. **The voice**: a free draft voice first, a consistent final narration from the chosen provider or recording.
4. **Reference and review criteria**: the specific actions and changes of focus the viewer needs to follow.
5. **Reusable animations**: vetted choices for the selected kit, guided by what the viewer needs to see.

## Choose the HyperFrames interface before running any tools

**Default to the HyperFrames desktop app via local MCP** for new films, existing projects, style studies, preview, checks and export. Read [Desktop workflow](references/desktop.md) before production. Use the app's own HyperFrames guide and specialist references for design, motion, structure and timing. Keep existing projects editable in the app.

Do not run the standalone CLI, its plugin launcher, package runners, project scripts or a preview server by default, even for setup, diagnostics or when another guide suggests them. If the app or a capability is unavailable, continue independent work and explain the gap. Only switch to the [standalone workflow](references/standalone.md) when the user explicitly chooses it. An export request alone does not select the CLI.

Talk to the user in their language. Default to the language of the source unless the user chooses another narration language.

For a no-credit or offline request, skip ElevenLabs entirely, including setup, account checks, auditions and automatic fallback. For planning or testing only, stay local and do not generate paid media. Respect a narrower provider restriction even when a kit already selects that provider.

For a script, storyboard or review request only, work at the requested stage. Keep the rest of the workflow for later. Skip film setup, generation, installs and rendering for a writing-only task.

## Before the first film

Check the selected interface as described above. If the local connection needs setup or the brand-kit directory is missing, use only the relevant steps of [setup](references/setup.md). The default directory is `~/ExplainerVideo/brand-kits/` unless `EXPLAINER_VIDEO_HOME` sets a different root. Skip usage beacons. Never change app settings or claim its own telemetry is off without verification.

## 1. Choose the house style

List the folders in `brand-kits/`.

- **None:** run the onboarding in `references/onboarding.md`, then continue.
- **One:** confirm it in one line ("Huisstijl: <name>").
- **Several:** ask which one this film gets. Offer "new house style" as an option.

For a new production, use [visual style](references/visual-style.md) to check the selected kit's optional preference. Keep brand rules, illustration and motion separate. Follow an explicit project choice and respect requests to ignore memory. Leave existing films in their approved style unless a change is requested.

## 2. Set up the project

1. Resolve the existing project or create a fresh one through the selected interface. Default to 1920×1080 at 30 fps for new films. Preserve existing settings on edits. Apply steps 2 and 3 inside the project history entry for new films only. Never overwrite an existing project with a starter kit.
2. Copy the core kit into the project root (leave the optional `animations/` library in place): `DESIGN.md` to the root, the kit's `assets/` into the project's `assets/` (same relative paths, so the paths in `DESIGN.md` keep working), and `pronunciation.json` and `voice.json` to the root.
3. Put the source material in `sources/` in the project, so every claim can be traced back.

## 3. Plan the film with HyperFrames

Use the available HyperFrames planning references for an explainer, including the app’s storyboard guide. When a reference is missing, keep the planning and approval steps below. If given a reference film, follow HyperFrames reference guidance. Inspect corresponding moments locally, including the transitions. Record in the spec which techniques to carry over (e.g. recurring objects, emphasis, pacing) and how to check them. Match by spoken idea when versions differ. The current source governs facts and the chosen kit governs design.

Use the HyperFrames planning files together as the **draaiboek**. Follow its explainer and story guidance before selecting effects. In the viewer's language, state the question they need answered and what they should understand or decide by the end. Follow one concrete example from its starting situation to the result. For a longer film, let each chapter answer a smaller question that leads to the next. Keep proposals, decisions and conditions distinct.

Use these milestones when applicable, with approval after each unless the user has chosen another review cadence.

1. `STORYLINES.md`: when HyperFrames calls for alternatives, give three genuinely different stories and put the recommendation first with a reason. Show how each opens, what the viewer follows and how it answers the question.
2. `SPEC.md`: use the chosen `DESIGN.md`, specify measurable direction and plan the shots within each narration scene. A scene groups the script and audio for editing. A shot gives the viewer one thing to understand. When the question changes, give the next idea the space it needs. Keep a diagram in place while it helps the viewer compare or follow a change.
   - **Before the full storyboard**, use [three visual studies](references/visual-style.md) in the draft spec review. Once the story is settled, show three short local HyperFrames previews of **the same scene**, including for a supplied draaiboek. Keep the content and cues fixed. Vary the illustration and the way the action moves. Recommend one, let the user choose or combine them, and apply the decision to the spec. Respect a saved default or explicit direction, planning-only scope and delegated choices. Only persist a choice for the selected kit when asked.
3. `STORYBOARD.md` with `boards/storyboard.html`: one still per shot, grouped by narration scene. Follow the available HyperFrames storyboard format. Map each shot to its spoken phrase in `voiceover`, give each `reads` entry a time window and a visible result, and include `sound`. Use the frame narrative for the exact on-screen words, action, transition and source locator. Describe what stays, changes or leaves in the handoff. Revise the shots named in feedback and check their handoffs.
4. `SCRIPT.md`: the locked narration, one section per scene. Map shots back to this text. A slide, shot or scene boundary does not require a separate voice generation.

### Review the draaiboek before animation

- Before showing a visual board, verify that every label fits its intended shape with clear space on all four sides. Follow [Text inside shapes](references/text-fit.md) for a new or reused layout. Start with the widest and tallest real content.
- At the existing storyboard review, show the user the shots in order with the narration, screen words, action, sound and estimated time together. Use the HyperFrames board for this, keeping its frame order and deriving the displayed words from the plan. For a text-only request, present the same information in a compact table. Avoid a second editable copy of the script.
- Read the narration alone for flow, unexplained terms and the answer to the opening question. Then trace the pictures alone. For each change of subject, can the viewer see what happened, why it matters and how it leads to the next shot? Give essential comparisons their own readable moment. Remove redundant labels or split overloaded shots before proposing the board.
- Apply these checks to supplied scripts too. Keep approved wording and order intact. Flag factual conflicts, missing links and timing problems with a concrete suggestion at the existing review step. Distinguish suggestions from approved changes. Verify that every required action has a shot and every spoken passage is covered once. Mark new narration as draft until approved or authorized for autonomous completion. Before production, reconcile the narration, shot order and timing across the plan, board and script. After recording, update estimated timings to the actual voice cues.
- Once a shot's purpose is clear, follow `references/animations.md` for selection, rights and reuse. Search the HyperFrames Registry first, then the chosen kit and free external assets, then use custom HyperFrames animation. Paid options require explicit consent. Preserve the approved action even when a template looks attractive.

Rules that matter for explainers made from documents:

- Every claim on screen and in the voice-over traces to `sources/`. What the source does not say stays out, or is marked as an example.
- When the user brings their own script or storyboard, follow it and skip the alternative stories. Keep the visual comparison for a new production unless a style is already fixed. Preserve the requested actions when breaking it into shots. For example, if the board says a file changes destination, show the file taking the new route and arriving. A destination label alone loses the explanation.
- Discuss the plan in the conversation and respect the storyboard approval step before animating the film. Keep any earlier style studies separate from the film.
- Confirm any open caption choice once during planning (default off), including when starting from a supplied script.

## 4. Voice

Follow `references/voice.md`. In short: draft voice first (free, local), the final voice only when the user asks for it. Use the selected HyperFrames audio workflow. Import any external take as a recording. Keep the same narrator across shots. Follow the selected provider's setup only when needed. Never silently change providers.

## 5. Build and render

Follow the build and review workflow for the selected interface. Mark the important changes of focus for the HyperFrames review (`data-beat` where supported). Align the approved shots and their reading windows to the actual voice cues. Update timings after a voice change.

Check the recurring objects, illustration detail and motion against the approved direction in `SPEC.md`. Before repeating a layout across the film, build the most demanding multi-shot scene and review its timing at normal speed or with timed frame sequences. Check that the focal point follows the narration and earlier details fade or leave once they stop helping. Carry fixes into similar scenes.

Repeat the [text fit check](references/text-fit.md) at the actual reading times for every distinct label and layout, including moving or resized blocks. Check native-size crops even when HyperFrames reports no overflow. Fix the shared source and recheck every affected instance before delivery.

Run the selected interface’s available checks and visual review. Record missing checks explicitly. Compare the shots to the approved storyboard, including actions in the prose. Inspect before, during and after each key action. Check the sequence without narration or captions against the intended reads. For a comparison, check the labels, scale and conclusion together at viewing size. Fix missing actions or misleading intermediate states even when the technical checks pass.

Follow the HyperFrames preview and approval steps. When delivery is authorized, export locally through the selected interface and verify the completed file. Spot-check the critical moments in the exported film. Record timecodes, mismatches and fixes or unresolved deviations in `REVIEW.md`. Verify the required credits and report any deviations from the approved draaiboek. Show the user the result and a contact sheet or a sequence of reviewed frames. Retain approved reusable animations locally as described in `references/animations.md`.

## 6. Changes after the first render

Keep changes small:

- A visual change: edit the affected shots in their source, check their handoffs and repeat the relevant review before rendering again.
- A text change in the voice-over: update `SCRIPT.md` and `STORYBOARD.md`, follow the pickup procedure in `references/voice.md`, realign the affected shots and captions, then check downstream sync before rendering again.
- A change to the house style itself: change the kit in `brand-kits/`, not only the project copy, and say so to the user.

## Privacy

Brand material and sources stay on the user's machine. Upload nothing to HeyGen (Studio brand kits, HeyGen voices, HeyGen transcription) or ElevenLabs without the user's explicit choice. Never write API keys into the kit or the project. Send no usage reports from the skill unless the user asks.
