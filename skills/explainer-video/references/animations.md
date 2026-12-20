# Reusable animation in HyperFrames

Use this during shot planning and review. Keep HyperFrames responsible for the composition, timeline and export. Use the [selected interface](desktop.md). Apply the upstream registry and media guidance for provenance and dependencies without launching standalone tools on the desktop route.

## Choose by action

Start from the approved story. A reusable block needs to suit both the action and the selected visual direction. In the shot description name the object, the change the viewer must see and the final state. A spinning arrow cannot demonstrate that a parcel changed destination. Reuse an existing project choice for the same action unless it failed review. Respect explicitly requested assets. For a new choice, search in this order and stop at the first good fit:

1. **HyperFrames Registry.** Search the available app catalog or approved local registry with a generic action such as "compare two values". Check dependencies, notices and editable parameters. A search result is not an installed asset. If catalog search or import is unavailable, state that and move to the next source. Never install a CLI to fill the gap.
2. **Chosen brand kit.** Check its local `animations/` entries by action, object and approved visual language. Confirm that the package is intact and the rights still cover this project. Copy only the selected version and dependencies into the project. Preserve the editable source in the kit.
3. **Free external motion.** Use the media workflow for a specific gap. Consider [useAnimations](https://useanimations.com/lottie-icons) for small actions, [LottieFiles Free](https://lottiefiles.com/free-animations) for illustrations and [Lordicon Free](https://lordicon.com/pricing) when its credit requirements fit. Search with generic public terms. Never upload the script, brand kit, client names or reference footage for a search.
4. **Custom HyperFrames animation.** If the available items cannot show the action faithfully, animate it in the existing composition with the approved illustration and motion from `SPEC.md` and the kit's brand rules. For [style studies](visual-style.md), apply the proposed direction for each variant. Reuse the same object across shots when that helps the viewer.
5. **Paid option.** Only propose one if it adds clear value. Explain the cost, usage conditions and free alternative. Wait for explicit approval before any purchase, subscription or credit use. A saved key or logged-in account does not grant consent.

For offline work use only already local resources and custom HyperFrames motion. Skip downloads, remote catalog installation and unavailable services. Report unavailable sources accurately. In a plan-only task describe the choice without installing or saving assets.

## Select and track

- Compare candidates at the final viewing size. Check the action and endpoint, line weight, palette, contrast, recoloring rights and feasibility, timing and compatibility with other assets. A decorative effect must never change a numerical comparison or imply an unsupported outcome.
- Check the **specific item's** current terms for the intended audience, commercial use, modification, attribution, local reuse and source redistribution separately. Check bundled fonts, images, libraries and audio too. Preserve required license files and notices. Consult [Lottie Simple License](https://lottiefiles.com/page/license) for covered files. If permission for the intended use is unclear, choose another candidate. If only source reuse is unclear, keep a link and notes in the kit instead of the file. Do not bulk mirror a catalog.
- In the project's `sources/animations.md`, record each selection once. Include shot IDs, action, project path, creator, source URL or internal origin, version, license and link, date checked, restrictions, modifications and required credit with placement. Reuse existing media ledger IDs instead of duplicating records. Carry credits into the actual delivery as required. Keep credentials and signed URLs out of records.
- Import local files through the installed media workflow. For Lottie follow HyperFrames `references/runtimes.md` for the installed version. Keep resources local, disable autoplay and expression execution, set looping deliberately and let the HyperFrames timeline drive seeking. Never run downloaded scripts as part of an asset. Review editable registry code and its remote dependencies before integration. For offline rendering, package permitted dependencies locally or choose another block.

## Test and retain

Check a representative shot before repeating it. Seek forward and backward to the same cue. Inspect the initial state, action and final hold against the spoken words, including a cut or transition. If playback differs, fix or replace the item. Include results and any missing action or required credit in the existing HyperFrames review.

After the user has approved an animation for reuse (individually or through a standing choice for the kit), retain the tested, permitted version under `brand-kits/<slug>/animations/<action-id>/<version>/` beside the kit's `assets/`. Create this folder on first use. Never modify previous versions or import the entire library into a film. Use an existing entry when the version and content match. A render request alone is not approval for reuse. Never save an asset whose terms forbid retaining the source for other projects.

Give each entry a `README.md` with action keywords, author, source, version, license evidence, date checked, allowed uses, credits, kit approval, runtime dependencies, adjustable parameters, cue and end-state notes. Include only permitted, portable assets, notices and optional previews. Strip project-specific content and private data first. Use a link-only entry for permitted references when source copying is restricted. Keep the library local to that kit and out of the public plugin.
