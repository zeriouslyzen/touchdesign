# ICEBURG Autonomous Builder

## Quick start

Run capabilities, build, package and repair:

```
python -m src.iceburg.cli capabilities .
python -m src.iceburg.cli build-any .
python -m src.iceburg.cli package . --target macos --app-name MyApp --bundle-id com.example.myapp --dmg
python -m src.iceburg.cli repair .
```

## Supported ecosystems (phase 1)

- SwiftPM (macOS)
- Node (npm/yarn/pnpm)
- Python (pip/poetry)
- Docker

## Notes

- Commands run non-interactively and are intended to be idempotent.
- macOS packaging supports unsigned .app, optional codesign, notarytool, and DMG creation.
