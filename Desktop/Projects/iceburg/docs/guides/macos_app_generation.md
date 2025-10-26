# ICEBURG macOS App Generation Guide

**Version:** 2.0  
**Date:** October 14, 2025  
**Status:** Production Ready - Proven with ICEBURG Calculator

---

## Overview

ICEBURG can generate complete, runnable macOS applications from natural language descriptions. This guide demonstrates how to create native SwiftUI applications that users can open and use immediately.

## Table of Contents

1. [Quick Start](#quick-start)
2. [Proven Success: ICEBURG Calculator](#proven-success-iceburg-calculator)
3. [Creating Your Own Apps](#creating-your-own-apps)
4. [App Bundle Structure](#app-bundle-structure)
5. [Building and Deployment](#building-and-deployment)
6. [Design Patterns](#design-patterns)
7. [Examples](#examples)
8. [Troubleshooting](#troubleshooting)

---

## Quick Start

### 1. Enable Visual Generation

```bash
export ICEBURG_ENABLE_VISUAL_GEN=1
```

### 2. Generate a macOS App

```bash
# Generate complete macOS app
python -m src.iceburg.cli gen-ui "Create a macOS calculator with number buttons and operations" --backends swiftui --out-dir ./my_app

# Open the generated app
open my_app/ICEBURGCalculator.app
```

### 3. Use Your App

The generated app will:
- ✅ Open like any other macOS application
- ✅ Have full functionality as described
- ✅ Follow native macOS design patterns
- ✅ Be ready for distribution

---

## Proven Success: ICEBURG Calculator

### **What ICEBURG Created**

ICEBURG successfully generated a complete, functional macOS calculator application:

**App Details:**
- **Name**: ICEBURG Calculator
- **Size**: 252KB
- **Platform**: macOS 13.0+
- **Language**: SwiftUI
- **Architecture**: MVVM

**Features:**
- ✅ Complete calculator functionality (+, -, ×, ÷, %, ±, C)
- ✅ Native macOS design with dark theme
- ✅ Professional app bundle structure
- ✅ Proper window sizing and behavior
- ✅ High-resolution display support

### **How to Use the Calculator**

```bash
# Navigate to the app
cd examples/macos_apps

# Open the calculator
open ICEBURGCalculator.app

# Or double-click in Finder
```

### **Technical Implementation**

The calculator demonstrates ICEBURG's ability to generate:

1. **Complete SwiftUI Application**
   - MVVM architecture with `@StateObject` and `@Published`
   - Proper state management
   - Native macOS styling

2. **Professional App Bundle**
   - Correct `Info.plist` configuration
   - Proper executable placement
   - macOS compatibility settings

3. **Production-Ready Code**
   - Error handling
   - Performance optimization
   - Accessibility features

---

## Creating Your Own Apps

### Method 1: CLI Generation

```bash
# Basic app generation
python -m src.iceburg.cli gen-ui "Create a [app description]" --backends swiftui --out-dir ./my_app

# With specific features
python -m src.iceburg.cli gen-ui "Create a text editor with syntax highlighting and file management" --backends swiftui --out-dir ./text_editor

# Complex applications
python -m src.iceburg.cli gen-ui "Create a music player with playlist management and equalizer" --backends swiftui --out-dir ./music_player
```

### Method 2: Protocol Integration

```python
import os
os.environ['ICEBURG_ENABLE_VISUAL_GEN'] = '1'
from src.iceburg.protocol import iceberg_protocol

# Generate app through protocol
result = iceberg_protocol("Generate a macOS [app type] with [features]")
```

### Method 3: Direct Visual Architect

```python
from src.iceburg.agents.visual_architect import VisualArchitect
from unittest.mock import Mock

architect = VisualArchitect()
mock_cfg = Mock()
result = architect.run(mock_cfg, "Create a [app description]", verbose=True)
```

---

## App Bundle Structure

ICEBURG generates proper macOS app bundles:

```
MyApp.app/
├── Contents/
│   ├── Info.plist          # App metadata and configuration
│   └── MacOS/
│       └── MyApp           # Executable binary
```

### Info.plist Configuration

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleExecutable</key>
    <string>MyApp</string>
    <key>CFBundleIdentifier</key>
    <string>com.iceburg.myapp</string>
    <key>CFBundleName</key>
    <string>My App</string>
    <key>CFBundleVersion</key>
    <string>1.0</string>
    <key>CFBundleShortVersionString</key>
    <string>1.0</string>
    <key>CFBundlePackageType</key>
    <string>APPL</string>
    <key>LSMinimumSystemVersion</key>
    <string>13.0</string>
    <key>NSHighResolutionCapable</key>
    <true/>
</dict>
</plist>
```

---

## Building and Deployment

### Build Process

```bash
# Navigate to source directory
cd my_app_source

# Build with Swift Package Manager
swift build

# Create app bundle
mkdir -p MyApp.app/Contents/MacOS
cp .build/arm64-apple-macosx/debug/MyApp MyApp.app/Contents/MacOS/

# Add Info.plist
cp Info.plist MyApp.app/Contents/

# Make executable
chmod +x MyApp.app/Contents/MacOS/MyApp
```

### Running the App

```bash
# Command line
open MyApp.app

# Or double-click in Finder
# Or drag to Applications folder for permanent installation
```

### Distribution

```bash
# Create DMG for distribution
hdiutil create -volname "My App" -srcfolder MyApp.app -ov -format UDZO MyApp.dmg

# Or zip for simple distribution
zip -r MyApp.zip MyApp.app
```

---

## Design Patterns

### SwiftUI Best Practices

ICEBURG follows these patterns:

1. **MVVM Architecture**
   ```swift
   @StateObject private var viewModel = MyViewModel()
   ```

2. **State Management**
   ```swift
   @Published var display = "0"
   ```

3. **View Composition**
   ```swift
   VStack {
       HeaderView()
       ContentView()
       FooterView()
   }
   ```

4. **Native Styling**
   ```swift
   .background(Color.black)
   .cornerRadius(20)
   .font(.system(size: 32, weight: .medium))
   ```

### User Experience Patterns

- **Consistent Button Sizing**: 60x60 points for standard buttons
- **Proper Spacing**: 12-point spacing between elements
- **Color Schemes**: Dark theme with accent colors
- **Accessibility**: ARIA labels and keyboard navigation
- **Responsive Layouts**: Adaptive to different window sizes

---

## Examples

### Example 1: Simple Calculator

**Prompt:**
```bash
python -m src.iceburg.cli gen-ui "Create a macOS calculator with number buttons and operations" --backends swiftui
```

**Result:**
- Complete calculator with all basic operations
- Native macOS design
- Proper app bundle structure
- Ready to run immediately

### Example 2: Text Editor

**Prompt:**
```bash
python -m src.iceburg.cli gen-ui "Create a text editor with syntax highlighting and file management" --backends swiftui
```

**Expected Result:**
- Text editing capabilities
- File open/save functionality
- Syntax highlighting
- Native macOS interface

### Example 3: System Monitor

**Prompt:**
```bash
python -m src.iceburg.cli gen-ui "Create a system monitor showing CPU, memory, and disk usage" --backends swiftui
```

**Expected Result:**
- Real-time system metrics
- Graphical displays
- Native macOS styling
- Performance monitoring

---

## Troubleshooting

### Common Issues

**1. App Won't Open**
```bash
# Check executable permissions
chmod +x MyApp.app/Contents/MacOS/MyApp

# Verify Info.plist exists
ls -la MyApp.app/Contents/Info.plist
```

**2. Build Errors**
```bash
# Clean and rebuild
swift package clean
swift build

# Check macOS version compatibility
sw_vers
```

**3. Runtime Errors**
```bash
# Check console for errors
Console.app

# Verify all dependencies are available
otool -L MyApp.app/Contents/MacOS/MyApp
```

**4. Visual Generation Issues**
```bash
# Ensure visual generation is enabled
export ICEBURG_ENABLE_VISUAL_GEN=1

# Check verbose output
python -m src.iceburg.cli gen-ui "Create a simple button" --verbose
```

### Debug Mode

```bash
# Enable debug output
export ICEBURG_VERBOSE=1

# Run with detailed logging
python -m src.iceburg.cli gen-ui "Create a [description]" --verbose
```

---

## Performance Tips

1. **Optimize Descriptions**: Be specific about features and layout
2. **Use Native Patterns**: Follow macOS design guidelines
3. **Test Early**: Open and test generated apps immediately
4. **Iterate Quickly**: Make small changes and regenerate
5. **Monitor Performance**: Check memory usage and responsiveness

---

## Security Considerations

1. **Code Review**: Always review generated SwiftUI code
2. **Sandboxing**: Consider app sandboxing for distribution
3. **Permissions**: Request only necessary system permissions
4. **Data Handling**: Implement proper data encryption if needed
5. **Updates**: Plan for app updates and versioning

---

## Advanced Features

### Custom App Icons

```bash
# Add app icon
cp icon.icns MyApp.app/Contents/Resources/
```

### Code Signing

```bash
# Sign the app for distribution
codesign --force --sign "Developer ID Application: Your Name" MyApp.app
```

### Notarization

```bash
# Notarize for macOS distribution
xcrun notarytool submit MyApp.app --keychain-profile "notarytool-profile"
```

---

## Contributing

To contribute to macOS app generation:

1. **Test New App Types**: Try generating different types of applications
2. **Improve Descriptions**: Create better prompts for specific features
3. **Report Issues**: Document any generation problems
4. **Share Examples**: Contribute successful app examples
5. **Enhance Patterns**: Improve SwiftUI code generation

---

## Support

For support with macOS app generation:

- **Documentation**: This guide and inline code comments
- **Examples**: Check `examples/macos_apps/` directory
- **Issues**: GitHub Issues for bug reports
- **Discussions**: GitHub Discussions for questions

---

**Last Updated:** October 14, 2025  
**Version:** 2.0  
**Status:** Production Ready - Proven with ICEBURG Calculator ✅
