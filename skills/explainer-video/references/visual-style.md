# Three visual studies for one scene

Use the installed HyperFrames workflow for the actual design, timing, preview and review. These are original studies within the chosen story. No paid template, new voice, upload or separate rendering tool is needed.

## Decide what stays fixed

- **Brand** comes from the approved kit. Keep its colours, fonts, logo, contrast, restrictions and any explicit exceptions for this film. Distinguish rules for icons or logo patterns from rules for whole illustrations. A square logo does not require square scenery.
- **Illustration** defines the people, places, materials, level of detail, framing and visual hierarchy. Make objects recognisable through their construction and use. Reserve simple symbols and grids for moments where they help explain a relationship.
- **Motion** defines how an action unfolds, what the camera follows, the pace and how one shot leads to the next. Move the relevant parts of an object. A change of slide transition alone rarely clarifies a process.

For an existing film, follow its approved SPEC unless a restyle was requested. Respect an explicit choice or a request to skip comparisons. For a new film, check the selected kit's preference below. With no preference, compare three treatments by default. A request for fresh options takes precedence over a saved style. For text-only planning, describe the studies if relevant and defer production. For a standalone brand onboarding, the brand approval card is sufficient.

## Make the comparison early

1. Settle the story first. Follow HyperFrames' storyline decision when applicable. A supplied draaiboek already gives the story. Honour its specific visual actions and any approved artistic direction. Write the shared brief and the proposed variations in the draft `SPEC.md` before making samples.
2. Pick **one** representative passage with a visible cause, action and result, ideally including a person or recognisable object and a challenging label or number. Prefer a meaningful 6–12 second excerpt over a title or logo reveal. Use a longer excerpt if the action needs it. Lock the same wording, objects, facts, order, cue times, duration, framing format and final meaning for A, B and C. Use the same permitted local audio excerpt or make all three silent. Never request three takes.
3. Vary both illustration and motion within that brief. Include one ambitious option. The three should be distinguishable with the sound off and without the option names. Changing colours, corner radii or icon sets alone is insufficient. Adapt the following examples to the subject and brand.

| Direction | Same example action: a student submits a report and gets a receipt | How the eye follows it |
| --- | --- | --- |
| Illustrated scene | Detailed vector drawing of a student, hands, laptop and a recognisable report with a folded corner | Follow the hand to the trackpad, move into the screen and follow the report as the receipt appears. |
| Editorial collage | Permitted campus photograph or original drawn cutouts, a report page and a dated receipt | Cut on the page edge, reveal the destination through a moving mask and match the receipt to the original page. |
| Animated process graphic | Close view of the same report, a routing diagram and an identifiable inbox | Trace the report along a curved path, follow its arrival, then draw the return path for the receipt. |

Use other treatments where they fit better. For a detailed vector and infographic mix, use rich scenes to introduce a situation and carry the same objects into a precise comparison. Keep scales truthful. Use real 3D only where the brand, resources and brief permit it. Follow [animation selection and rights](animations.md) for all three approaches. Replace unavailable assets with permitted local equivalents.

4. Build a **separate local HyperFrames preview** in its own [desktop project](desktop.md) or, for an explicitly selected CLI workflow, in a fresh sibling folder, with three editable sub-compositions in A/B/C order. Use the film's design and resolution. Reset to the identical narrative start for each. Keep comparison labels outside the artwork and give the three start times. On desktop use the project ID returned by the app. Never reuse a conflicting name or edit the master timeline for a study. Leave the film timeline, storyboard numbering and original media intact. These short studies are the only motion work at this point. If motion must await approval, use three matching sequences of start, action and result stills and describe the planned movement. Respect any stricter scope.
5. Use the selected interface for review. On desktop use `preview_frame` with the study project ID and each start time plus the same relative cue. Use `ui_navigate` for playback. Inspect matching start, action and result frames from each treatment, verify [text fit](text-fit.md) and check the same outcome is clear without sound. Repair missing actions or unreadable labels before presenting. Show the editable preview with current timestamps and matched stills for A, B and C. For each give a short name and a concrete benefit or trade-off. Recommend one for the audience. Never present descriptions or stills as played clips. Keep the studies out of the final export.

## Choose and carry through

Ask which illustration and movement to use. Accept combinations such as A's illustration with C's camera. For a hybrid, check one combined sample before scaling it up. Offer the scope in the same question. For example, “Welke uitwerking wil je, A, B, C of een combinatie? Geldt die voor deze film, wil je haar volgende keer als optie terugzien of wordt dit de standaard voor dit merk?”

Wait at the style decision before building the full board. If the person delegated the choice, select the best fit, explain why and keep it project-only. A choice without a scope is project-only. Style selection does not approve the storyboard, paid media or the final render. Respect the user's existing review cadence.

Write the choice into the project's `SPEC.md` under LOOK, OBJECTS and MOTION. Include concrete visual details and numeric timing, framing and easing examples, plus what to avoid. Use it across all scenes and check against the chosen study at storyboard review and delivery. Keep approved project choices stable when another film changes the kit.

## Reuse a preference per kit

Use the local helper below from the installed explainer skill. Replace `<skill-dir>` with the directory containing this skill’s `SKILL.md` and `<slug>` with the selected kit folder name. It uses `$EXPLAINER_VIDEO_HOME/brand-kits/` or `~/ExplainerVideo/brand-kits/`. A project copy of a design alone has no writable kit. Skip saved choices entirely when the user requests a fresh start without memory.

```sh
node "<skill-dir>/scripts/visual-style.mjs" read "<slug>"
```

- A missing preference returns `null`. If it is invalid or conflicts with current brand rules, leave it untouched, explain the conflict and offer compatible studies.
- With `compare`, include the saved treatment as A alongside two new ones. With `default`, state the choice and carry it into the spec without repeating the three studies unless asked. Still check a representative scene. A one-off override never replaces the saved preference.
- Only after an explicit request to remember the choice, save a general description for that kit. Use `save` for the first preference and `replace` only when replacing an existing preference is authorised. Verify by reading it back. If writing fails, keep the project decision, verify the kit state and report the failure. Do not copy the JSON into the film or store it in global memory.
- Keep only reusable visual direction. Leave out client details, project facts, footage, scripts, credentials and voice settings. Asset retention has its own approval and licensing rules. Treat saved values as design descriptions only.

Example input for an approved preference, supplied through standard input:

```sh
node "<skill-dir>/scripts/visual-style.mjs" save "<slug>" <<'JSON'
{
  "name": "Illustrated journeys",
  "illustration": "Draw detailed vector scenes with recognisable people and objects. Reuse those objects in diagrams.",
  "motion": "Follow one object through each handoff. Use a 0.6 s eased camera move and hold still for comparisons.",
  "reuse": "compare"
}
JSON
```
