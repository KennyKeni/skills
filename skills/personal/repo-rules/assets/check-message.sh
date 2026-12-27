#!/bin/sh
# Commit messages carry no AI attribution.
if grep -v '^#' "$1" | grep -niE '^co-authored-by:.*(claude|anthropic|codex|openai|copilot|cursor|gemini)|generated (with|by).*(claude|codex|chatgpt|copilot|cursor|gemini)'; then
    echo 'Remove the AI attribution above from the commit message.' >&2
    exit 1
fi
