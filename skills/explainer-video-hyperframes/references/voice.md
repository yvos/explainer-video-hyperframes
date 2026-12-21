# Voice

Use a free draft while shaping the film. Use final speech only when requested. A scene is an editing unit. Keep one natural performance across visual cuts. Local draft files can still be per scene.

## `voice.json`

```json
{
  "language": "nl",
  "draft": { "engine": "voicestudio", "voice": "", "language": "nl", "seed": 7, "speed": 1.0, "instruct": "" },
  "final": {
    "engine": "elevenlabs",
    "voice_id": "",
    "model": "eleven_multilingual_v2",
    "settings": {
      "stability": 0.70,
      "similarity_boost": 0.75,
      "style": 0.0,
      "use_speaker_boost": true,
      "speed": 1.0
    }
  }
}
```

`draft.engine`: `voicestudio` (default), `say` (macOS, fallback), `kokoro` (only for languages Kokoro supports, never Dutch) or `recording`. `final.engine`: `elevenlabs`, `voicestudio`, `recording` or `heygen`. A `voicestudio` entry has `voice`, `language`, `seed`, `speed` and `instruct` instead of the ElevenLabs fields (see `voicestudio.md`). Save the user's preference. A saved preference alone never authorizes a paid call or upload. For older kits, fill missing settings for Multilingual v2 in the project copy only. Preserve explicit values, including zero and false.

The example is a starting point for a calm factual narrator. Higher stability can reduce variation but may flatten delivery. It cannot lock pitch. Pick a voice whose natural register already fits the intended language and audience. Avoid dramatic punctuation and performance tags unless requested. Keep the approved words intact.

## Pronunciation

The voice reads the spoken text, the screen shows the written text. `pronunciation.json` maps written words to a spelling the voice pronounces well, for example `{"Moodle": "Moedl", "SQL": "es-kjoe-el"}`. Apply it only to the text sent to the voice. When the user hears a word wrong, add it to the kit's `pronunciation.json`, not only the project's copy.

## Writing for the voice

Most pronunciation problems are solved in the text, before any setting. Write the script to be heard, then let `pronunciation.json` handle the words that still go wrong.

- **Write numbers, dates and abbreviations out** in the spoken text: "19 april" as "negentien april", "2027" as "twintig zevenentwintig", "5.3" as "vijf punt drie", "142" as "honderdtweeënveertig". Check every number and date in the script, not only the ones that sounded wrong once.
- **Spell names and terms phonetically** in `pronunciation.json`: "Moodle" as "Moedl", "H5P" as "haa-vijf-pee", "DLO" as "dee-el-oo".
- **Steer stress with an accent** ("Avétika") and syllables with hyphens ("ac-cep-ta-tie-om-ge-ving"). Split long compounds when the voice swallows them.
- **Use punctuation for pauses:** a comma gives a short pause, a full stop a longer one. Split a long sentence when the voice rushes or stumbles.
- **Change the word** when a term stays hard after two tries: choose a synonym the voice speaks well, with the user's approval of the changed script.
- **Codes and file names** ("01A", "#CleanUp") always need an entry: "nul één A".

After a fix, replace only the affected passage (see Pickups).

## Draft voices

- **VoiceStudio (default):** local and free, with good Dutch voices, including the user's own (cloned) or a designed voice; follow `voicestudio.md`. The draft take can become the final take.
- **macOS `say` (fallback without VoiceStudio):** `say -v "<voice>" -r <rate> -o assets/vo/NN.aiff -f spoken-NN.txt`, then `ffmpeg -i assets/vo/NN.aiff assets/vo/NN.wav`. Check `say -v '?'` for the voice. Enhanced and Premium voices sound much better; the user downloads them in System Settings › Accessibility › Spoken Content › System Voice › Manage Voices. For Dutch: Xander or Claire.
- **Kokoro:** `npx hyperframes tts`, local and free, for the languages it supports. It has no Dutch.
- **Not on a Mac and no supported language:** ask for a recording (see below), or go straight to the final voice.

## Final voices

- **VoiceStudio (default):** see below.
- **ElevenLabs (optional, paid):** use the continuity procedure below. If neither MCP nor an environment key is available, follow step 6 of `setup.md`.
- **VoiceStudio:** local and free, so the draft take is normally also the final voice. Use the same continuous-take and pickup rules as below, but no cost check or paid-call approval is needed. Generate with the `voicestudio` terminal command as in `voicestudio.md`. Check the speech model's licence before commercial use: the default model is non-commercial only.
- **Own recording:** the user records the scenes (or exports them from Clipchamp, Word read-aloud, a phone) as one file per scene or one file for the film. Put them in `assets/vo/`.
- **HeyGen:** only when the user chooses it; follow the `media-use` skill for the sign-in.

## ElevenLabs continuity

Use only the authorized speech and voice operations for this film. Cloning, agents, calls and music each need their own request. Check the current plan's commercial-use and attribution rules before delivery.

For a dry run, offline work or a no-credit instruction, only plan locally. Skip all ElevenLabs calls and credentials, including subscription checks. Use existing local recordings or an approved offline draft for timing. Never let automatic TTS fallback select a cloud service.

1. **Prepare the take locally.** Join only spoken paragraphs from the locked script in order with blank lines, after pronunciation substitutions. Exclude headings, scene numbers and directions. Keep normal sentence punctuation across slide boundaries. Count the resulting characters including separators. Report the planned calls, character count and available allowance (`check_subscription` where available). Do not assume credits equal characters. Do not incur unapproved costs, including extra samples or retries.
2. **Choose once.** Use `search_voices` to verify the exact library voice ID. If needed, use `search_voice_library` for preview links. Guide the user through Voice Library → Add and check that the voice appears in their library. Never substitute the account default for a missing ID.
3. **Freeze the profile.** Save the selected ID, model, language, settings and output format in the project copy of `voice.json`. Use the same values for the entire narrator track and pickups. Keep the approved take as a local listening reference. An optional paid audition should span a transition with different sentence types and requires explicit authorization. Never splice the audition into a different performance by default.
4. **Prefer one continuous take** for the locked narration when it fits the model and tool limits. Multilingual v2 is the default for long narration (10,000 characters per request at writing, check current limits). For longer text, use as few coherent passages as practical. Split at natural pauses between topics, keeping sentences and their answers together. A visual change alone never starts a new request.
5. **Keep the originals** in a fresh project subfolder under `assets/vo/`. Record the passage boundaries, file paths, profile, provider, request times and available request IDs locally. Keep credentials out of these records. Verify each file decodes fully, contains the intended speech and ends cleanly before accepting it. Preserve earlier takes on failure.

### Choose a supported route

- **ElevenLabs MCP preferred.** For each take use `text_to_speech` with spoken `text`, `voice_id`, `model_id` from `final.model`, `language`, `output_format` (default `mp3_44100_128`), a project `output_directory` and the five settings above as **top-level** arguments. Use the actual returned filename. Inspect the offered schema. If it lacks context fields, use the continuous take or coherent passages and review their joins. Never claim these calls used request stitching.
- **Direct API** if already configured and authorized for this project, e.g. for linked passages when MCP lacks context. Use the [speech endpoint](https://elevenlabs.io/docs/api-reference/text-to-speech/convert) with the same profile. Pass the ID in the path, format in the query, `language_code`, `model_id`, `text` and nested `voice_settings` in JSON. Use only `ELEVENLABS_API_KEY` from the environment. Never extract MCP secrets or ask the user to paste a key into chat. Check the HTTP status and content before saving audio. Keep privacy settings intact.
- **Linked passages.** When supported, complete each request before the next. Use up to three consecutive preceding `request-id` response headers (oldest first, under two hours old) in `previous_request_ids`. Give the opening sentence of the following passage as `next_text` where available. Use only the same narrator, profile, film and approved text. If IDs are unavailable or stale, use the preceding sentence as `previous_text` where supported. Omit missing context and never send both text and IDs for the same side. Do not enable history to get IDs. [Request stitching](https://elevenlabs.io/docs/eleven-api/guides/how-to/text-to-speech/request-stitching) is unavailable for Eleven v3. Respect model-specific controls and limits, including [voice settings](https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech). If the selected route cannot honor a required setting, disclose the limitation before generation.

## Timing and review with HyperFrames

Use `media-use` and its audio reference. Pass external takes as recording lines with stable IDs, project-relative paths and no TTS text. For example, the voice-only request for a single source can be:

```json
{
  "lang": "nl",
  "speed": 1,
  "lines": [{ "id": "narrator", "audio": "assets/vo/take-01/master.mp3" }],
  "bgm": { "mode": "none" }
}
```

If local word times are available, supply them in the recording line’s `words` array with a `text` field and `start` and `end` times in seconds. Use the installed launcher and audio helper’s voice-only mode (`--only tts`) for this import. Leave music and effects to the film's sound plan. Verify every expected ID, recording source, duration and word coverage in `audio_meta.json`. Retain the actual ElevenLabs provenance even when the import says recording. Use local HyperFrames transcription for missing timings, with a multilingual model for Dutch. Map the words back to `SCRIPT.md` in sequence. Check uncertain words, numbers, names and the first and last phrase of every passage. Report unmatched words with listening timecodes. Use written spelling in captions. Keep a continuous master on the timeline and time visuals to it. Avoid repeated audio or inserted silence at slide cuts.

In `REVIEW.md`, give listening timecodes for the beginning, middle, end and both sides of each take boundary. Compare similar spoken phrases for pitch, pace, warmth, breathiness and volume against the reference. Include short local excerpts for side-by-side listening when possible. Flag audible changes in delivery separately from loudness issues. Gain adjustment alone cannot correct a change of register. When listening is unavailable, state that the listening check remains open. Transcript and level checks cannot establish tone.

## Pickups

For visual edits reuse the audio unchanged. For changed words or a drifting passage, preserve unaffected audio and replace the smallest complete phrase or passage bounded by natural pauses. Keep the same profile. With supported fresh neighbors, use `previous_request_ids` and `next_request_ids` for the adjacent takes. Within one master use adjacent approved text instead where supported. For isolated MCP pickups include surrounding sentences as spoken handles only if their extra cost is approved, then trim the handles at pauses. Never silently regenerate a larger section. Check both joins for missing or doubled words and a consistent delivery. Update HyperFrames word timings, captions, shot windows and downstream offsets before repeating the review.
