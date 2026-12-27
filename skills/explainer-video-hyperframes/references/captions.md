# Switchable captions

Default for every film: captions the viewer can turn on and off, delivered as a subtitle track in the MP4 plus `.srt` and `.vtt` files (for Stream, Moodle, YouTube). Nothing is burned into the image. Follow the user's or the kit's choice when it is `burned-in` or `off`. For burned-in captions follow HyperFrames `references/captions.md`.

`scripts/captions.mjs` in this skill writes the text exactly as in `SCRIPT.md` and takes only the times from the word timings in `audio_meta.json`. So "HBO" stays "HBO", even when the voice was given "haa-bee-oo". Run it in the project root after the final take and the final timing:

```bash
node <this-skill>/scripts/captions.mjs write audio_meta.json <name>
node <this-skill>/scripts/captions.mjs mux <render>.mp4 <name>.srt <name>.mp4 --lang nl
```

- Several passages: give each start on the timeline in seconds, `--at intro=0 --at aanvraag=42.5`. If the single narration does not start at 0, pass its start too.
- A passage that is trimmed or cut up on the timeline no longer matches its take. Correct the times in the `.srt` and `.vtt` by hand there.
- `matched` is the share of words found in the transcript. Below about 0.8, check the transcript language and model before trusting the times. Always check the first and last caption, numbers and names against the sound.
- `mux` copies picture and sound without a new encode. Render to a working name and mux to the delivery name.
- Check the result with `ffprobe`: one `mov_text` stream with the right language. Deliver the MP4, `.srt` and `.vtt` together.
- After any change of voice or timing, write and mux again.
