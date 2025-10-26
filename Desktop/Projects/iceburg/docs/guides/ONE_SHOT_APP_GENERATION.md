# ICEBURG One-Shot App Generation

## Overview

ICEBURG now supports one-shot app generation with full packaging, signing, and distribution capabilities. This guide covers the complete pipeline from app description to distributable packages.

## Quick Start

### Basic App Generation

```bash
# Generate a simple calculator app
python -m src.iceburg.cli build-app "A calculator app with basic arithmetic operations" --platform macos --framework swiftui

# Generate a VS Code-like IDE
python -m src.iceburg.cli build-app "A VS Code IDE with Monaco editor, file explorer, and terminal" --platform macos --framework swiftui --features monaco-editor file-explorer terminal

# Generate a game app
python -m src.iceburg.cli build-app "A 2D platformer game with physics and animations" --platform macos --framework swiftui --features game physics animations
```

### Advanced App Generation with Signing

```bash
# Generate and sign an app
python -m src.iceburg.cli build-app "A productivity app with task management" --platform macos --framework swiftui --sign --notarize --dmg

# Generate for iOS
python -m src.iceburg.cli build-app "A fitness tracking app" --platform ios --framework swiftui --features health-tracking charts

# Generate for Android
python -m src.iceburg.cli build-app "A social media app" --platform android --framework flutter --features user-auth feed messaging
```

## Command Reference

### `build-app` Command

```bash
python -m src.iceburg.cli build-app DESCRIPTION [OPTIONS]
```

**Arguments:**
- `DESCRIPTION`: Natural language description of the app to generate

**Options:**
- `--out-dir, -o`: Output directory for generated app (default: `./dist`)
- `--platform, -p`: Target platform (default: `macos`)
- `--framework, -f`: Framework to use (default: `swiftui`)
- `--features`: Features to include (multiple allowed)
- `--sign`: Code sign the generated app
- `--notarize`: Notarize the app for distribution
- `--dmg`: Create DMG for distribution
- `--verbose, -v`: Enable verbose output

**Supported Platforms:**
- `macos`: macOS desktop applications
- `ios`: iOS mobile applications
- `android`: Android mobile applications
- `web`: Web applications
- `windows`: Windows desktop applications
- `linux`: Linux desktop applications

**Supported Frameworks:**
- `swiftui`: SwiftUI for Apple platforms
- `react`: React for web applications
- `flutter`: Flutter for cross-platform
- `electron`: Electron for desktop applications
- `vue`: Vue.js for web applications

**Common Features:**
- `monaco-editor`: Monaco code editor integration
- `file-explorer`: File system browser
- `terminal`: Terminal emulation
- `database`: Database integration
- `auth`: User authentication
- `charts`: Data visualization
- `animations`: UI animations
- `physics`: Physics engine
- `networking`: Network communication

## App Generation Pipeline

### 1. Analysis Phase
- **Pattern Recognition**: Analyzes the description to identify app type and complexity
- **Feature Detection**: Extracts requested features and capabilities
- **Platform Selection**: Determines optimal framework and platform

### 2. Generation Phase
- **Code Generation**: Creates application code using appropriate templates
- **UI Components**: Generates SwiftUI views, React components, or Flutter widgets
- **Business Logic**: Implements core functionality based on requirements
- **Integration**: Connects components and features

### 3. Security Phase
- **Red Team Analysis**: Scans for risky APIs and security vulnerabilities
- **Policy Checks**: Validates compliance with platform requirements
- **Dependency Scan**: Analyzes third-party dependencies for security issues

### 4. Build Phase
- **Compilation**: Compiles the generated code using appropriate toolchains
- **Linking**: Links frameworks and dependencies
- **Optimization**: Applies platform-specific optimizations

### 5. Packaging Phase
- **App Bundle Creation**: Creates platform-specific app bundles
- **Resource Management**: Handles assets, icons, and metadata
- **Configuration**: Generates Info.plist, entitlements, and other config files

### 6. Signing Phase
- **Code Signing**: Signs the app with Developer ID
- **Entitlements**: Applies security entitlements
- **Validation**: Verifies signing and bundle integrity

### 7. Distribution Phase
- **Notarization**: Submits app for Apple notarization
- **DMG Creation**: Creates distribution disk images
- **Store Preparation**: Prepares app for App Store submission

## Advanced Features

### Custom App Templates

ICEBURG includes specialized templates for common app types:

#### IDE Applications
```bash
python -m src.iceburg.cli build-app "A VS Code-like IDE" --features monaco-editor file-explorer terminal lsp-client git-integration
```

**Features:**
- Monaco Editor with syntax highlighting
- File explorer with tree view
- Integrated terminal with SwiftTerm
- LSP client for code intelligence
- Git integration with visual diff
- Multi-panel layout with resizable panes

#### Calculator Applications
```bash
python -m src.iceburg.cli build-app "A scientific calculator" --features scientific-functions history memory
```

**Features:**
- Basic and scientific functions
- Calculation history
- Memory operations
- Custom themes
- Keyboard shortcuts

#### Game Applications
```bash
python -m src.iceburg.cli build-app "A 2D platformer game" --features physics animations sound-effects
```

**Features:**
- 2D physics engine
- Sprite animations
- Sound effects and music
- Level editor
- Save/load system

#### Database Applications
```bash
python -m src.iceburg.cli build-app "A customer management system" --features database forms reports
```

**Features:**
- SQLite database integration
- Form builders
- Report generation
- Data visualization
- Export capabilities

### Multi-Platform Generation

Generate the same app for multiple platforms:

```bash
# Generate for macOS
python -m src.iceburg.cli build-app "A note-taking app" --platform macos --framework swiftui

# Generate for iOS
python -m src.iceburg.cli build-app "A note-taking app" --platform ios --framework swiftui

# Generate for Android
python -m src.iceburg.cli build-app "A note-taking app" --platform android --framework flutter

# Generate for Web
python -m src.iceburg.cli build-app "A note-taking app" --platform web --framework react
```

### Custom Configuration

#### Info.plist Generation
ICEBURG automatically generates appropriate Info.plist files based on app features:

```swift
// IDE App Info.plist
{
    "CFBundleIdentifier": "com.iceburg.ide",
    "CFBundleName": "ICEBURG IDE",
    "NSAppleEventsUsageDescription": "This IDE needs access to Apple Events for automation.",
    "NSDocumentsFolderUsageDescription": "This IDE needs access to your Documents folder.",
    "CFBundleDocumentTypes": [
        {
            "CFBundleTypeName": "Source Code",
            "CFBundleTypeRole": "Editor",
            "CFBundleTypeExtensions": ["swift", "py", "js", "html", "css", "json"]
        }
    ]
}
```

#### Entitlements Generation
Security entitlements are automatically configured:

```xml
<!-- IDE App Entitlements -->
<dict>
    <key>com.apple.security.app-sandbox</key>
    <true/>
    <key>com.apple.security.files.user-selected.read-write</key>
    <true/>
    <key>com.apple.security.network.client</key>
    <true/>
    <key>com.apple.security.automation.apple-events</key>
    <true/>
</dict>
```

## Distribution and Deployment

### macOS App Distribution

#### Code Signing
```bash
# Sign with Developer ID
python -m src.iceburg.cli build-app "My App" --sign

# Environment variables for signing
export APPLE_DEVELOPER_ID="Developer ID Application: Your Name (TEAM123)"
export APPLE_TEAM_ID="TEAM123"
```

#### Notarization
```bash
# Notarize for distribution
python -m src.iceburg.cli build-app "My App" --sign --notarize

# Configure notarytool
xcrun notarytool store-credentials notarytool --apple-id your@email.com --team-id TEAM123
```

#### DMG Creation
```bash
# Create distribution DMG
python -m src.iceburg.cli build-app "My App" --sign --notarize --dmg
```

### App Store Submission

```bash
# Generate App Store package
python -m src.iceburg.cli build-app "My App" --platform macos --framework swiftui --sign --notarize --app-store
```

### Direct Distribution

```bash
# Generate for direct distribution
python -m src.iceburg.cli build-app "My App" --platform macos --framework swiftui --sign --notarize --dmg --direct-distribution
```

## Troubleshooting

### Common Issues

#### Build Failures
```bash
# Check build logs
python -m src.iceburg.cli build-app "My App" --verbose

# Verify dependencies
swift package resolve
```

#### Signing Issues
```bash
# Check Developer ID
security find-identity -v -p codesigning

# Verify keychain access
security unlock-keychain
```

#### Notarization Issues
```bash
# Check notarization status
xcrun notarytool history --apple-id your@email.com --team-id TEAM123

# Verify app bundle
spctl --assess --verbose --type install MyApp.app
```

### Debug Mode

Enable debug mode for detailed logging:

```bash
export ICEBURG_DEBUG=true
python -m src.iceburg.cli build-app "My App" --verbose
```

### Performance Optimization

For large applications, use optimization flags:

```bash
# Optimize for release
python -m src.iceburg.cli build-app "My App" --optimize --strip-symbols
```

## Best Practices

### App Description Guidelines

1. **Be Specific**: Include specific features and capabilities
2. **Mention Platform**: Specify target platform if important
3. **Include Use Cases**: Describe how the app will be used
4. **Specify Complexity**: Mention if it's a simple or complex app

**Good Examples:**
- "A VS Code IDE with Monaco editor, file explorer, terminal, and Git integration"
- "A scientific calculator with history, memory, and graphing capabilities"
- "A 2D platformer game with physics, animations, and level editor"

**Poor Examples:**
- "An app"
- "Something cool"
- "A program"

### Feature Selection

Choose features that match your app's purpose:

- **IDE Apps**: `monaco-editor`, `file-explorer`, `terminal`, `lsp-client`, `git-integration`
- **Calculator Apps**: `scientific-functions`, `history`, `memory`, `themes`
- **Game Apps**: `physics`, `animations`, `sound-effects`, `level-editor`
- **Database Apps**: `forms`, `reports`, `visualization`, `export`

### Platform Considerations

- **macOS**: Full feature support, native performance
- **iOS**: Touch-optimized UI, App Store compliance
- **Android**: Material Design, Google Play compliance
- **Web**: Responsive design, browser compatibility

## Examples

### Complete IDE Generation

```bash
python -m src.iceburg.cli build-app "A VS Code-like IDE with Monaco editor, file explorer, terminal, LSP client, and Git integration" --platform macos --framework swiftui --features monaco-editor file-explorer terminal lsp-client git-integration --sign --notarize --dmg --verbose
```

### Scientific Calculator

```bash
python -m src.iceburg.cli build-app "A scientific calculator with history, memory, graphing, and custom themes" --platform macos --framework swiftui --features scientific-functions history memory graphing themes --sign --dmg
```

### 2D Platformer Game

```bash
python -m src.iceburg.cli build-app "A 2D platformer game with physics, animations, sound effects, and level editor" --platform macos --framework swiftui --features physics animations sound-effects level-editor --sign --dmg
```

### Cross-Platform Note App

```bash
# macOS version
python -m src.iceburg.cli build-app "A note-taking app with sync, search, and tags" --platform macos --framework swiftui --features sync search tags --sign --dmg

# iOS version
python -m src.iceburg.cli build-app "A note-taking app with sync, search, and tags" --platform ios --framework swiftui --features sync search tags

# Android version
python -m src.iceburg.cli build-app "A note-taking app with sync, search, and tags" --platform android --framework flutter --features sync search tags
```

ICEBURG's one-shot app generation system provides a complete pipeline from natural language descriptions to distributable applications, supporting multiple platforms, frameworks, and distribution methods.
