# Text inside shapes

Use this check for labels, badges, cards, chart cells and other text meant to sit inside a shape. Apply it in the HyperFrames storyboard and review passes. A caption intentionally placed under a diagram belongs to its own space. Check that it clears the diagram and neighbouring captions.

## Design for the longest content

- Pair each label with its visible background. Keep them in one component with a shared transform. Give the text real padding and room for every line. Prefer intrinsic sizing or a grid with gaps to independently positioned text and rectangles.
- Reserve a clear area inside the border, excluding icons, header strips and dividers. Use the kit's insets when specified. Otherwise start with at least 0.4 em horizontally and 0.25 em vertically, measured from visible letters to the inside edge. For a 32 px label that means 13 px left and right and 8 px above and below, rounded up. Increase the gap for a heavy border or curved corner.
- Test the widest actual string, longest unbroken word, deepest multiline label and widest formatted counter value before repeating the component. Include the fallback font if it can be used in the render. Character counts and declared padding alone cannot establish fit.
- Grow or redistribute the available space first. For wrapping text, allow a deliberate line break and enough height. Move adjacent elements with the change. Preserve approved wording, legibility and the type hierarchy. Never hide overflow, squash type, add ellipses or waive a check to conceal a failure.

## Inspect all instances

1. From the shot timings, list a settled time for **each distinct text and layout state**, including reused elements, substitutions and the last value of a counter. Add the narrowest readable point during a resize or move. Batch these times in the installed HyperFrames CLI's targeted checks and snapshots. Keep the standard full check and visual review. Confirm the browser actually ran.
2. Use the actual render fonts and dimensions. Inspect close crops of the timed HyperFrames frames at native scale. A clean layout report or a reduced contact sheet can miss a label that uses up its padding. For adjacent shapes, SVG or canvas, identify the real painted edge behind the text, even when it is a separate element.
3. For HTML measurements, wait for the fonts and layout to settle. Compare each line's text range with the intended inner area in the same coordinate system. Check the sides separately, including the bottom of the last line. Outer element bounds or scroll width alone miss text extending into padding. Font metrics may include extra space above and below glyphs. Resolve borderline results against the rendered pixels, including accents and descenders. Check SVG strokes, rounded corners and rotated stamps on the actual frames.
4. Treat contact, clipping, spill, unintended wrapping and lost breathing room as defects throughout the reading window. An intentional masked entrance must still resolve to a fully readable label. Fix the source component or generator and recheck all uses, neighbours and transitions. Repeat after a copy, font, timing or size change.
5. Before sharing the board or final film, record the states covered, timecodes of failures and verified corrections in the existing review notes. State any unverified cases. Check the repaired moments again in the exported file when a render is requested. Never claim all labels passed from a sample.
