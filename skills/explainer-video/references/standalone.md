# Explicit standalone choice

Only use this route when the user explicitly requests the standalone HyperFrames CLI or agrees to it after a desktop limitation. Explain that it may download packages and start a local preview server. Keep an existing desktop project safe from concurrent writers. Do not switch a running export between interfaces.

Use the installed upstream HyperFrames skill and its current launcher, dependencies and work loop. If missing, offer the official HyperFrames plugin for the user's host before installing it. Keep usage reports off with `HYPERFRAMES_NO_TELEMETRY=1` for every invocation and skip usage beacons unless requested.

- Follow the upstream doctor and project history steps. Initialise only new projects. Keep studies in a separate folder. Preserve the same planning, approval, privacy and voice rules as on desktop.
- Use the upstream registry and media helpers for catalog search, asset installation and recording import. Use their documented recording format with stable IDs, local paths and known word times. Use the voice-only recording import (`--only tts` where supported) with an `audio` path and no generation text. Check the recording source, ID, duration and word coverage in `audio_meta.json`. Keep music and effects in the sound plan. Never synthesize a replacement for an existing recording.
- Use the upstream full check, review snapshots and targeted native crops. Verify the browser ran. Preview per the upstream guide. Render only when approved and inspect the resulting file. Record any missing checks.
- For a one-off CLI task, return to the desktop default on the next task. Never persist this as a user preference without a request.
