# Setup

Run this the first time the skill is used on a machine, and whenever a check fails. Check first, install only what is missing, and ask the user once before installing anything ("I'll install: …, OK?"). Report what was installed and what the user still has to do themselves.

## 1. HyperFrames skills

- **Claude Code:** installing this plugin also installs `hyperframes@hyperframes` (declared as a dependency). If the `hyperframes` skill is still missing: `claude plugin marketplace add heygen-com/hyperframes` and `claude plugin install hyperframes@hyperframes`, then tell the user to start a new session.
- **Codex:** `codex plugin marketplace add heygen-com/hyperframes` and `codex plugin add hyperframes@hyperframes`, then a new session.
- **Other agents:** `npx skills add heygen-com/hyperframes`.

Cloning the HyperFrames repository needs Git LFS. When it fails on LFS, install `git-lfs` (below) and try again.

## 2. Tools

Check with `npx hyperframes doctor`, `git lfs version` and `uvx --version`.

- **macOS with Homebrew:** `brew install node ffmpeg git-lfs uv` (only the missing ones). Node must be 22.19 or newer.
- **Without Homebrew or on another OS:** give the user the install links (nodejs.org, ffmpeg.org, git-lfs.com, docs.astral.sh/uv) and wait.
- Chrome for rendering is fetched by HyperFrames itself; Docker is not needed.

## 3. No usage reports

Turn HyperFrames telemetry off: `npx hyperframes telemetry disable` (persistent; check with `npx hyperframes telemetry status`). Also skip the usage note that the `hyperframes` skill asks to send. Only turn either on when the user explicitly asks.

## 4. Draft voice (macOS)

Check `say -v '?'` for an Enhanced or Premium voice in the narration language. If there is none, the user downloads one; the agent cannot: System Settings › Accessibility › Spoken Content › System Voice › Manage Voices, then the language and the voice (for Dutch: Xander or Claire, Enhanced). Until then the basic voice works for a first draft.

## 5. ElevenLabs (optional)

Ask whether the user wants ElevenLabs. If not, skip this step. If yes:

1. The user makes an API key on elevenlabs.io (Developers › API Keys; Text to Speech, Voices read and User read are enough).
2. The key never goes into the chat. The user enters it themselves:
   - **Claude Code:** the plugin brings the ElevenLabs MCP server. The user runs `/plugin configure explainer-video@explainer-video` and fills in the key, then starts a new session.
   - **Codex:** the user runs in a terminal `codex mcp add elevenlabs --env ELEVENLABS_API_KEY=<key> -- uvx elevenlabs-mcp`, then starts a new session.
   - **A host with its own secret dialog** (for example T3 Code): add the server there with the key stored as a secret.
3. In the new session, check with `check_subscription`. Choosing and adding a voice: see `voice.md`.

## 6. Folder for brand kits

Create `$EXPLAINER_VIDEO_HOME/brand-kits/` (default `~/ExplainerVideo/brand-kits/`).
