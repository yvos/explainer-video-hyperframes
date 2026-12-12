#!/bin/sh
# Starts the official ElevenLabs MCP server, but only when the user gave an API key
# (Claude Code: /plugin configure explainer-video@explainer-video). Without a key it stops quietly.
case "$ELEVENLABS_API_KEY" in
  ""|'${'*) echo "explainer-video: no ElevenLabs API key configured; ElevenLabs is off." >&2; exit 0 ;;
esac
command -v uvx >/dev/null 2>&1 || { echo "explainer-video: uvx not found; install uv (brew install uv)." >&2; exit 1; }
exec uvx elevenlabs-mcp
