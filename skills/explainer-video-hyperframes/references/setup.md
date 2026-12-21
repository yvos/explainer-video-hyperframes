# Setup

The user should not need a terminal. You (the agent) run every command yourself, explain in one plain sentence what each step is for, and ask the user only simple questions they can answer with yes or no or a short choice. Never ask the user to type a command. Answer in the user's language.

Use this file in two situations:

- **Installation:** the user asked to install this plugin from its GitHub page (`INSTALL.md` sent you here). Do all steps.
- **First use, or a check fails:** the skill sent you here because the brand-kit folder is missing, the `hyperframes` skill is missing or `npx hyperframes doctor` fails. Do only the steps that are not yet done.

## 0. Ask first, then work

Find out what is missing (steps 1 and 2) before asking anything. Then ask, in one message:

1. "To make videos I need to install: <list of what is missing, in plain words>. OK?" (skip when nothing is missing)
2. Unless VoiceStudio is already installed: "For the voice I use VoiceStudio, a free app that makes good voices on your own computer (also in your own voice). Shall I install it?" (yes / no / later)
   Only mention ElevenLabs when the user asks for a paid voice: "You can add ElevenLabs later if you want a paid voice."
3. "In which language will your videos usually be spoken?" (default: the language the user writes in)

Work through the rest without further questions, except where a step below says the user has to do something themselves.

## 1. Tools

Check: `uname -s`, `brew --version`, `git lfs version`, `node --version` (22.19 or newer), `ffmpeg -version`, `uvx --version`.

- **macOS:** install what is missing with Homebrew: `brew install git-lfs node ffmpeg uv` (only the missing ones). Without Homebrew, install it first with the official command from brew.sh; it asks for the Mac password in the terminal window, so tell the user that a password prompt will appear and that it is safe.
- **Windows or Linux:** use the system package manager (winget, apt, dnf). If you cannot, give the user the download pages (git-lfs.com, nodejs.org, ffmpeg.org, docs.astral.sh/uv) and wait.
- Chrome for rendering is fetched by HyperFrames itself; Docker is not needed.

## 2. Plugins

HyperFrames needs Git LFS (step 1) before it can be installed.

- **Claude Code:**
  ```bash
  claude plugin marketplace add heygen-com/hyperframes
  claude plugin marketplace add yvos/explainer-video-hyperframes
  claude plugin install explainer-video-hyperframes@explainer-video
  ```
  HyperFrames is installed automatically as a dependency. Check with `claude plugin list`.
- **Codex:**
  ```bash
  codex plugin marketplace add heygen-com/hyperframes
  codex plugin add hyperframes@hyperframes
  codex plugin marketplace add yvos/explainer-video-hyperframes
  codex plugin add explainer-video-hyperframes@explainer-video
  ```
- **Other agents:** `npx skills add heygen-com/hyperframes` and `npx skills add yvos/explainer-video-hyperframes`.

## 3. No usage reports

Run `npx hyperframes telemetry disable` and check with `npx hyperframes telemetry status`. Tell the user in one line that HyperFrames will not send usage reports. Only turn it on when the user explicitly asks.

## 4. VoiceStudio (default voice)

VoiceStudio is the default voice, for drafts and for the final take. Follow `voicestudio.md`: check, install if the user said yes, and add its MCP server for the agent you are running in (Claude Code, Codex, T3 Code or another). If VoiceStudio is already installed and running, skip step 5 entirely.

## 5. Fallback draft voice (only without VoiceStudio)

Only when VoiceStudio is not installed and the user does not want it, or cannot install it now:

- **macOS:** check `say -v '?'` for an Enhanced or Premium voice in the chosen language. If there is none, the user has to download one; you cannot. Open the settings for them with `open "x-apple.systempreferences:com.apple.Accessibility-Settings.extension"` and tell them the path: Spoken Content › System Voice › Manage Voices › <language> › a voice marked Enhanced or Premium (for Dutch: Xander or Claire). Check again when they say it is done. Until then the basic voice works for a first draft.
- **Windows or Linux:** there is no free built-in voice that sounds good enough. Tell the user the options: ElevenLabs, or recording the text themselves.

## 6. ElevenLabs (only when the user said yes)

1. **Account and key.** Open `https://elevenlabs.io/app/settings/api-keys` for the user (`open <url>` on macOS). Tell them: sign in or make a free account, click "Create API key", give it a name, allow Text to Speech, Voices (read) and User (read), and copy the key.
2. **Hand over the key without the chat.** The key must never appear in the conversation. Use the first that applies:
   - The host has its own secret dialog (for example T3 Code's `request_secret`): use it and add the MCP server through the host.
   - Otherwise: create an empty file `~/.explainer-video-key`, open it in a text editor for the user (`open -e ~/.explainer-video-key` on macOS), and ask them to paste the key, save and close it. Do not print the file.
3. **Add the official ElevenLabs MCP server** with the key from the file, then delete the file:
   - Claude Code: `claude mcp add elevenlabs -s user -e ELEVENLABS_API_KEY="$(cat ~/.explainer-video-key)" -- uvx elevenlabs-mcp`
   - Codex: `codex mcp add elevenlabs --env ELEVENLABS_API_KEY="$(cat ~/.explainer-video-key)" -- uvx elevenlabs-mcp`
   - Then `rm ~/.explainer-video-key`.
4. Tell the user that the ElevenLabs tools work from the next session, and that choosing a voice comes later (`voice.md`). On the free plan the audio is for non-commercial use with attribution to ElevenLabs.

## 7. Brand-kit folder

Create `$EXPLAINER_VIDEO_HOME/brand-kits/` (default `~/ExplainerVideo/brand-kits/`).

## 8. Finish

Summarise in a few lines what was installed, what the user did themselves and what is still open. Then say: "Start a new session (or restart the app) and ask, for example: 'Make an explainer video of this document.' The first time, I'll make your house style with you."
