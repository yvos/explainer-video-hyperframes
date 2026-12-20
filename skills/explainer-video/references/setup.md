# Setup

Use the user's language. Run the authorized installation yourself. Do not ask the user to type commands. Check what is present first. During an update, preserve current connections, kits and voice choices. Skip onboarding questions that have already been answered. For a planning-only task, skip setup.

## 1. Check the desktop app

Use [the desktop workflow](desktop.md) by default. Check for the local HyperFrames desktop MCP tools and test with `project_list`. If unavailable, check whether the app is installed and running. Launch it when permitted. When missing, offer the official [HyperFrames desktop app](https://hyperframes.studio/) and get permission for any additional installation.

Use the app's local connection for the intended host. Reuse an existing connection. For a new connection, use the app's supported connection flow for that host, observing its credential handling and configuration scope. Keep credentials out of chat, projects, logs and plugin manifests. Never silently replace another connection. If the host needs a new session to load tools, explain that. Distinguish an installed plugin from a verified connection.

The desktop app supplies its own HyperFrames guide and renderer. Do not run a standalone launcher, package installer, diagnostic, telemetry command or preview server as part of this setup. Do not require a separate HyperFrames plugin. Keep any existing upstream plugin available. For an explicit CLI request only, see [standalone](standalone.md).

## 2. Install or update this plugin

Check the host's installed plugins and marketplaces. Add only a missing marketplace. Run the matching installation command for a new installation.

- Claude Code
  ```bash
  claude plugin marketplace add yvos/explainer-video
  claude plugin install explainer-video@explainer-video
  ```
- Codex
  ```bash
  codex plugin marketplace add yvos/explainer-video
  codex plugin add explainer-video@explainer-video
  ```

For an update, refresh only this marketplace. Use `claude plugin marketplace update explainer-video` then `claude plugin update explainer-video@explainer-video` or `codex plugin marketplace upgrade explainer-video` then `codex plugin add explainer-video@explainer-video`. Verify version and enabled status with `claude plugin list` or `codex plugin list --marketplace explainer-video --json`. Recheck the desktop connection. Installing this plugin never grants permission to use a paid service.

## 3. Optional tools and preferences

Check only dependencies needed for the chosen task. The local visual-style helper uses Node.js. Audio conversion or export inspection can use FFmpeg and FFprobe. Ask before installing missing tools. Do not invoke the standalone HyperFrames CLI to locate them. Send no usage events. The app manages its own privacy settings separately.

On first use, ask only for missing preferences such as narration language and whether the user wants a free draft or their own recording. Skip all ElevenLabs setup and calls for offline, testing or no-credit work. Use step 5 only for an explicitly requested ElevenLabs setup.

## 4. Draft voice

- **macOS:** check `say -v '?'` for an Enhanced or Premium voice in the chosen language. If there is none, the user has to download one; you cannot. Open the settings for them with `open "x-apple.systempreferences:com.apple.Accessibility-Settings.extension"` and tell them the path: Spoken Content › System Voice › Manage Voices › <language> › a voice marked Enhanced or Premium (for Dutch: Xander or Claire). Check again when they say it is done. Until then the basic voice works for a first draft.
- **Windows or Linux:** check for a suitable local voice or offer an existing recording.

## 5. ElevenLabs (only when the user said yes)

1. **Account and key.** Open `https://elevenlabs.io/app/settings/api-keys` for the user (`open <url>` on macOS). Tell them: sign in or make a free account, click "Create API key", give it a name, allow Text to Speech, Voices (read) and User (read), and copy the key.
2. **Hand over the key without the chat.** The key must never appear in the conversation. Use the first that applies:
   - The host has its own secret dialog (for example T3 Code's `request_secret`): use it and add the MCP server through the host.
   - Otherwise: create an empty file `~/.explainer-video-key`, open it in a text editor for the user (`open -e ~/.explainer-video-key` on macOS), and ask them to paste the key, save and close it. Do not print the file.
3. **Add the official ElevenLabs MCP server** with the key from the file only if you used the temporary file route. Check that uvx is available first. Skip these commands when the host handled the secret.
   - Claude Code: `claude mcp add elevenlabs -s user -e ELEVENLABS_API_KEY="$(cat ~/.explainer-video-key)" -- uvx elevenlabs-mcp`
   - Codex: `codex mcp add elevenlabs --env ELEVENLABS_API_KEY="$(cat ~/.explainer-video-key)" -- uvx elevenlabs-mcp`
   - Then `rm ~/.explainer-video-key`.
4. Tell the user that the ElevenLabs tools work from the next session, and that choosing a voice comes later (`voice.md`). On the free plan the audio is for non-commercial use with attribution to ElevenLabs.

## 6. Brand-kit folder

Create `$EXPLAINER_VIDEO_HOME/brand-kits/` (default `~/ExplainerVideo/brand-kits/`).

## 7. Finish

Report the installed version, which hosts are enabled, the desktop connection test and any outstanding steps. Mention a new session only when needed.
