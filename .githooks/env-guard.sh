#!/usr/bin/env bash
# Shared check: prints every given path that looks like an environment/secret file.
# Allowed: templates ending in ".example" (e.g. .env.example, deploy/site.env.example).
is_env_file() {
  local base="${1##*/}"
  case "$base" in
    *.example) return 1 ;;
    .env | .env.* | *.env | *.env.*) return 0 ;;
  esac
  return 1
}
