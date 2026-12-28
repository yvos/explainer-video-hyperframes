# VoiceStudio

[VoiceStudio](https://voicestudio.sh) is a free desktop app that makes speech on the user's own computer: no account, no credits, nothing sent to a cloud service. It speaks Dutch well, and it can use the user's own cloned voice or a voice designed from a description. It is the default voice of this plugin, for drafts and for the final take. macOS `say` is only a fallback when VoiceStudio is not available; ElevenLabs and a recording are optional.

Two parts:

- **The `voicestudio` terminal command** makes the audio files. `scripts/voiceover.mjs` runs it for every take.
- **VoiceStudio's own MCP server** (optional) lets the agent manage voices: list them, design one from a description, check that the app works.

## 1. Check

Run `voicestudio --json status` (if `voicestudio` is not on the PATH, try `/Applications/VoiceStudio.app/Contents/Resources/cli/voicestudio` on macOS).

- `"running": true`: ready. Go to step 3 if the MCP server is not yet added.
- The command exists but the app is not running or reports an error: ask the user to open VoiceStudio once and wait until it says it is ready.
- No command: step 2.

## 2. Install (ask first)

Installing VoiceStudio takes a few steps the user has to do in the app (first start, choosing and downloading a speech model of several GB). So offer it, and only install when the user says yes.

- **macOS with Homebrew (Apple Silicon):** run it yourself after a yes:
  ```bash
  brew tap debpalash/tap
  brew trust --cask debpalash/tap/voicestudio
  brew install --cask debpalash/tap/voicestudio
  ```
- **Otherwise** (no Homebrew, Windows, Linux, or the user prefers it): give the download link and let the user install it: https://github.com/debpalash/VoiceStudio/releases/latest (install guides on https://voicestudio.sh).

Then the user opens VoiceStudio and follows its first-run setup until the default voice works. Tell them that; you cannot do it for them. Check again with `voicestudio --json status` when they say it is done.

The terminal command is `voicestudio` on the PATH when the user turned it on in the app; otherwise it is found inside the app (`/Applications/VoiceStudio.app/Contents/Resources/cli/voicestudio` on macOS). If it is somewhere else, ask the user where it is.

## 3. Add VoiceStudio's MCP server

Get the exact address from the app, because the port can differ per computer:

```bash
voicestudio --json integrations mcp config --client generic
```

It returns `mcpServers.voicestudio.url` (usually `http://127.0.0.1:3900/mcp/`) and a header `X-OmniVoice-Client-Id`. Add it for the agent you are running in, with that agent's own client id. Check first whether a `voicestudio` server already exists; do not add it twice.

| Agent | How |
|---|---|
| Claude Code | `claude mcp add --transport http -s user voicestudio <url> -H "X-OmniVoice-Client-Id: claude-code"` |
| Codex | `voicestudio integrations mcp config --client codex` prints a `[mcp_servers.voicestudio]` block; append it to `~/.codex/config.toml` if that block is not there yet |
| T3 Code | its own MCP-server tool (`t3_mcp_server_update`): name `voicestudio`, the `url`, header `X-OmniVoice-Client-Id: t3-code` |
| Cursor and others | `voicestudio integrations mcp config --client cursor` (or `generic`) prints the configuration to paste |

The server only works while VoiceStudio runs, and its tools appear from the next session.

## 4. Use

In `voice.json`, set `draft.engine` or `final.engine` to `voicestudio` with a fixed profile:

```json
"final": { "engine": "voicestudio", "voice": "Yuri", "language": "nl", "seed": 7, "speed": 1.0, "instruct": "" }
```

- **Choose a voice:** `voicestudio --json voices list` (or the MCP tool `list_voices`). For samples, speak one sentence from the script with 2 or 3 voices and let the user listen and choose:
  ```bash
  node <this-skill>/scripts/voiceover.mjs samples --voices "<name>,<name>" --text "<sentence>"
  ```
- **No suitable voice yet:** the user can record or import their own voice in the app (Voice cloning), or you can design one from a description with the MCP tools `describe_voice` and `design_voice` (for example "calm Dutch woman, around 40, clear and friendly"). Then make samples again.
- **Take:** `node <this-skill>/scripts/voiceover.mjs plan`, then `make` ([voice.md](voice.md)). It uses the frozen profile from `voice.json` through the `voicestudio` command. Prefer one continuous take; it is local and free, so no cost check is needed.
- **Fast draft, full final:** `speech_model` picks the speech model per take, without changing the app's own setting. On Apple Silicon with both VoxCPM2 models installed, use the fast one while shaping the film and the full one for the final take. It is the same model with the same voices:
  ```json
  "draft": { "engine": "voicestudio", "speech_model": "mlx-audio/voxcpm2", "voice": "Yuri", "language": "nl", "seed": 7, "speed": 1.0, "instruct": "" },
  "final": { "engine": "voicestudio", "speech_model": "voxcpm2", "voice": "Yuri", "language": "nl", "seed": 7, "speed": 1.0, "instruct": "" }
  ```
  - Check `voicestudio --json engines list`: under `tts.backends`, `voxcpm2` is `available`, and `mlx-audio` is `available` with `active_model_id` `voxcpm2`. If so, add both fields to a kit or project that has no `speech_model` yet, and tell the user once. If not, leave `speech_model` out; VoiceStudio then uses its active model for both takes.
  - To set it up, the user installs VoxCPM2 and VoxCPM2 8-bit in the app (Model Catalogue), picks VoxCPM2 as the model inside MLX-Audio, and then makes VoxCPM2 the active engine again.
  - Once the script and pronunciation are approved, run `make --take final`. Emphasis and timing can differ from the draft, so use the final take's own timings for shots and captions before the final render.
- **Pickups:** change the text or `pronunciation.json` and run `make` again. Only the changed passage is spoken, with the same profile and seed. Check both joins.
- **Do not use the MCP tool `generate_speech` for files.** It returns the audio as base64 in the conversation, which floods the context. Use the terminal command.

## Articulation and delivery

Try these in order; make a short sample after each change and let the user listen.

- **Speed:** 0.9 to 0.95 often makes sounds clearer without sounding slow.
- **Seed:** another seed gives another variant of the same voice, sometimes with clearer articulation. Choose one and keep it for the whole video.
- **Instruct:** a short style such as "articulate clearly, calm pace". With a cloned voice it may have little effect: the reference recording usually decides more. Compare the sample length and sound with the plain sample before keeping it.
- **Another clone of the same speaker:** if the user has several, sample them; one may sound clearer.
- **A better reference recording:** has the most effect for a clone. 20 to 30 seconds, calm and clearly spoken, no echo, the same microphone and tone as the video. The user records it in the app (Voice cloning).

## Rules


- **Licence:** the app is free, but the default speech model (OmniVoice) is licensed for **non-commercial use only** (CC-BY-NC). VoxCPM2, full and 8-bit, is Apache-2.0 and allows commercial use. Before a commercial video, ask the user to check the model's licence in VoiceStudio's Model Manager, or to choose another engine there.
- **Cloning:** only clone the user's own voice, or a voice whose owner has given consent. Never clone a voice from a video or recording of someone else.
- VoiceStudio runs locally and costs nothing, so extra samples and takes need no permission. It is slower than ElevenLabs: a sentence can take 5 to 20 seconds.
