# Onboarding: a new brand kit

Goal: a kit HyperFrames can use as its brand spec, made from what the user already has, approved by the user before it is saved.

## The kit

```
brand-kits/<slug>/
  DESIGN.md          # the brand spec HyperFrames reads (frontmatter normative, prose intent)
  assets/
    logo/            # svg preferred; png with transparency; a version for light and dark grounds
    fonts/           # woff2/woff/ttf/otf, only with a license that allows embedding
    pattern/         # brand shapes, textures, backgrounds as svg where possible
    icons/
  visual-style.json      # optional, approved illustration and motion preference (visual-style.md)
  animations/            # optional, created on first approved reuse (animations.md)
  pronunciation.json     # pronunciation list for the voice, starts as {}
  voice.json          # voice choice, see voice.md
  film.json             # optional, fixed choices per film: tone, sound, captions, intro and outro
  sources.md            # what each value came from, and open points
```

## 1. Collect

Ask once for whatever exists, in this order of value, and accept anything:

1. Brand guidelines (pdf).
2. A presentation template (pptx or potx).
3. Logos.
4. Font files and their license.
5. Brand shapes, icons, photography rules.
6. Existing videos in the house style.
7. The website: `npx hyperframes capture <url> -o capture --json`. Use this as the fallback when there is little else.
8. A description in words.

Read documents with the agent's normal document skills (pdf, pptx, docx). A pptx is a zip: the theme (`ppt/theme/theme1.xml`) holds the colour and font scheme, `ppt/slideLayouts/` the layouts and `ppt/media/` the logos and shapes. Figma: use the `hyperframes:figma` skill.

## 2. Write `DESIGN.md`

Follow the brand-spec format in the `hyperframes` skill (`references/look.md`): colours with roles and hex, text-on pairings, typography in px for the canvas, spacing and grid, components (title card, section card, content frame, closing card, icon, chart), then the prose: what the brand is, the rules, Do and Don't, a motion proposal, and open points.

- Take values from the sources, never invent them. When sources disagree (two reds, two fonts), list both and ask.
- Check the contrast of every text-on pairing (WCAG 4.5:1 for body text) and report the ones that fail.
- Turn usage rules into Do and Don't lines (for example: at most one secondary colour per film, the logo only in its own colour or white).
- Fonts: if the brand font is not available as a file, name a free fallback with similar metrics and say so in `sources.md`.

## 3. Show and approve

This card approves the brand. The separate [visual studies](visual-style.md) belong to a film with a chosen story. Make one style card: a short HyperFrames composition or snapshot showing a title card, a section card, a content frame with an icon and a chart, and the closing card, in the kit's colours, type and logo. Show it with the contradictions and open points. Save the kit only after the user approves; change it as often as they ask.

## 4. Fixed choices for every film

Ask once, together with the style card, what should be the same in every film with this kit, and save only what the user answers in `film.json`:

```json
{
  "tone": { "address": "je", "register": "friendly", "notes": "" },
  "sound": { "sfx": "subtle", "music": "none" },
  "captions": "switchable",
  "fixed_parts": { "intro": "", "outro": "", "credits": "" }
}
```

`address` is how the viewer is addressed (Dutch: `je` or `u`), `register` is `friendly`, `formal` or `light`, `sfx` is `none`, `subtle` or `clear`, `music` is `none` or a mood, `captions` is `switchable`, `burned-in` or `off`. `fixed_parts` describes what always opens or closes the film, with asset paths relative to the kit, and the credits that must always appear. Leave unknown fields out. Kits without this file keep working with the defaults in [questions.md](questions.md).

## 5. Afterwards

Write `sources.md`, set `pronunciation.json` to `{}` and write `voice.json` with the defaults from `voice.md`. Tell the user where the kit is and that they can change it by asking.
