# Voice

Two rounds: a free draft voice while the film is being shaped, then the final voice once the user is happy. Make the audio per scene (`assets/vo/NN.wav`), so a text change costs one scene, not the whole film.

## `voice.json`

```json
{
  "language": "nl",
  "draft": { "engine": "say", "voice": "Xander (Enhanced)", "rate": 175 },
  "final": { "engine": "elevenlabs", "voice_id": "", "model": "eleven_multilingual_v2" }
}
```

`draft.engine`: `say` (macOS), `kokoro` (only for languages Kokoro supports, never Dutch) or `recording`. `final.engine`: `elevenlabs`, `recording` or `heygen`. Ask the user once and write their answer; on later films use it without asking.

## Pronunciation

The voice reads the spoken text, the screen shows the written text. `pronunciation.json` maps written words to a spelling the voice pronounces well, for example `{"Moodle": "Moedl", "SQL": "es-kjoe-el"}`. Apply it only to the text sent to the voice. When the user hears a word wrong, add it to the kit's `pronunciation.json`, not only the project's copy.

## Draft voices

- **macOS `say`:** `say -v "<voice>" -r <rate> -o assets/vo/NN.aiff -f spoken-NN.txt`, then `ffmpeg -i assets/vo/NN.aiff assets/vo/NN.wav`. Check `say -v '?'` for the voice. Enhanced and Premium voices sound much better; the user downloads them in System Settings › Accessibility › Spoken Content › System Voice › Manage Voices. For Dutch: Xander or Claire.
- **Kokoro:** `npx hyperframes tts`, local and free, for the languages it supports. It has no Dutch.
- **Not on a Mac and no supported language:** ask for a recording (see below), or go straight to the final voice.

## Final voices

- **ElevenLabs, through the ElevenLabs MCP server (preferred).** When the `elevenlabs` MCP tools are available (official server `elevenlabs-mcp`, run with `uvx`, key in its own environment):
  1. `check_subscription`: report the characters left against the script's character count before a full run. On the free tier the audio is for non-commercial use with attribution to ElevenLabs; say so once when the film is final.
  2. Choosing a voice: `search_voices` lists the voices in the user's own library. `search_voice_library` searches the public library (search for example "Dutch narrator"); give the user a short list with the preview URLs, which are free to download and listen to. A public voice works only after the user adds it to their own library; the MCP cannot do that. Give the user the steps: on elevenlabs.io open Voice Library, search the voice's name, click Add (free tier: three slots), then tell you which one. Check with `search_voices` that it is there before using it; until then `text_to_speech` returns `voice_not_found` (no characters charged).
  3. Per scene: `text_to_speech` with `voice_id` from `voice.json`, `language` set to the narration language (the default is `en`), `model_id` `eleven_multilingual_v2` and `output_directory` set to the project's `assets/vo/`. The server names the file itself (`tts_<text>_<time>.mp3`): rename it to `NN.mp3` straight away.
  4. Use only the speech and voice tools. Voice cloning, agents, phone calls and music cost money or act outside the project: only when the user asks.
- **ElevenLabs is not set up yet:** when the user wants ElevenLabs and neither the MCP tools nor `ELEVENLABS_API_KEY` are available, do step 5 of `setup.md`.
- **ElevenLabs without MCP (fallback).** Needs `ELEVENLABS_API_KEY` in the environment; never ask the user to paste the key into the chat or a file in the project. Per scene:

  ```bash
  curl -s -X POST "https://api.elevenlabs.io/v1/text-to-speech/$VOICE_ID" \
    -H "xi-api-key: $ELEVENLABS_API_KEY" -H "Content-Type: application/json" \
    -d "$(jq -n --rawfile t spoken-NN.txt '{text: $t, model_id: "eleven_multilingual_v2"}')" \
    -o assets/vo/NN.mp3
  ```

  ElevenLabs charges per character: before a full run, say how many characters the script has; on later changes, make only the changed scenes again.
- **Own recording:** the user records the scenes (or exports them from Clipchamp, Word read-aloud, a phone) as one file per scene or one file for the film. Put them in `assets/vo/`.
- **HeyGen:** only when the user chooses it; follow the `media-use` skill for the sign-in.

## Timing

Every route except HeyGen gives audio without word times. Get them with `npx hyperframes transcribe assets/vo/NN.wav --model small --language <language> --json` (the default model `small.en` is English only). The transcript has the spoken spelling and may mishear words: map its words back to the words of `SCRIPT.md` in order, keep the times, and use the script's spelling for cues and captions. Listen-check is the user's job: say which words the transcript could not match, so they know where to listen.
