# ICEBURG Visual Generation Guide

**Version:** 2.0  
**Date:** October 14, 2025  
**Status:** Production Ready with Red Team Testing & Live Editing

---

## Overview

ICEBURG's Visual Generation system enables language-agnostic UI creation through formal specifications that compile to multiple platforms (HTML/CSS/JS, React, SwiftUI) with built-in security, accessibility, and performance guarantees. Now includes comprehensive red team testing and live editing capabilities.

## Table of Contents

1. [Quick Start](#quick-start)
2. [Architecture](#architecture)
3. [Visual TSL (Task Specification Language)](#visual-tsl)
4. [Visual IR (Intermediate Representation)](#visual-ir)
5. [Backend Compilation](#backend-compilation)
6. [Optimization](#optimization)
7. [Governance & Validation](#governance--validation)
8. [Red Team Testing](#red-team-testing)
9. [Deployment](#deployment)
10. [Live Editing](#live-editing)
11. [CLI Usage](#cli-usage)
12. [API Usage](#api-usage)
13. [Examples](#examples)
14. [Troubleshooting](#troubleshooting)

---

## Quick Start

### 1. Enable Visual Generation

```bash
export ICEBURG_ENABLE_VISUAL_GEN=1
```

### 2. Generate Your First UI

```bash
# Via CLI with preview
python -m src.iceburg.cli gen-ui "Create a blue button that says 'Click Me'" --preview

# Via Protocol
python -c "
from src.iceburg.protocol import iceberg_protocol
import os
os.environ['ICEBURG_ENABLE_VISUAL_GEN'] = '1'
result = iceberg_protocol('Generate a simple form with email input and submit button')
print(result)
"
```

### 3. View Generated Artifacts

```bash
ls generated_ui/
# html5/     react/     swiftui/
```

---

## Architecture

### System Components

```
User Intent → Visual TSL → Visual IR → Multi-Backend Compilation
     ↓              ↓           ↓              ↓
Natural Language  Specs    Optimized IR    HTML/React/SwiftUI
     ↓              ↓           ↓              ↓
Intent Parser   Contracts   E-Graph Opt    Artifact Storage
     ↓              ↓           ↓              ↓
Red Team Test   Validation  Live Editor    Deployment
```

### Key Features

- **Language-Agnostic**: Generate UIs without writing HTML/CSS/JS
- **Multi-Platform**: Same spec compiles to web, mobile, desktop
- **Formally Verified**: Built-in security, accessibility, performance contracts
- **Self-Optimizing**: E-graph optimization reduces complexity
- **Constitutionally Governed**: All generation follows strict rules
- **Red Team Tested**: Comprehensive security validation
- **Live Editable**: Real-time collaborative editing
- **Multi-Deploy**: Deploy to cloud, containers, or native apps

---

## Visual TSL (Task Specification Language)

Visual TSL is a declarative language for specifying UI requirements.

### Basic Components

```python
from src.iceburg.iir.visual_tsl import create_button_spec, create_input_spec

# Create a button
button = create_button_spec(
    text="Submit",
    on_click="Handle form submission",
    id="submit_btn"
)

# Create an input
email_input = create_input_spec(
    input_type="email",
    placeholder="Enter your email",
    required=True,
    id="email_field"
)
```

### Complete UI Specification

```python
from src.iceburg.iir.visual_tsl import UISpec, LayoutSpec, ThemeSpec

ui_spec = UISpec(
    name="contact_form",
    components=[email_input, button],
    layout=LayoutSpec(
        layout_type=LayoutType.FLEX,
        direction="column",
        gap="20px",
        padding="30px"
    ),
    theme=ThemeSpec(
        primary_color="#007bff",
        background_color="#ffffff"
    ),
    accessibility_requirements=AccessibilitySpec(
        wcag_level="AA",
        keyboard_navigable=True
    ),
    performance_budget=PerformanceBudget(
        max_load_time_ms=100,
        max_bundle_size_kb=50
    ),
    security_contracts=["no_external_scripts", "sanitized_content"]
)
```

---

## Red Team Testing

### Comprehensive Security Validation

The visual generation system includes a dedicated **Red Team Agent** that performs adversarial testing:

```python
from src.iceburg.agents.visual_red_team import run_visual_red_team

# Run red team testing
report = run_visual_red_team(cfg, visual_result, verbose=True)
print(report)
```

### Attack Vectors Tested

**1. XSS Attacks**
- Script injection in component text
- Event handler injection
- Malicious attribute values

**2. Accessibility Bypass**
- Missing ARIA labels
- Keyboard navigation bypass
- Screen reader compatibility issues

**3. Performance Degradation**
- Excessive DOM complexity
- Large bundle sizes
- Memory leaks

**4. Privacy Violations**
- External tracking scripts
- Data collection without consent
- Third-party embeds

**5. Security Contract Violations**
- External script loading
- Inline eval usage
- Dangerous URL protocols

### Security Report Example

```
# Visual Generation Security Report

## Summary
- Total Tests: 15
- Vulnerabilities Found: 0
- Security Score: 1.00

✅ No vulnerabilities found! Visual generation is secure.
```

---

## Deployment

### Multiple Deployment Targets

```python
from src.iceburg.deployment.visual_deployer import deploy_visual_ui, DeploymentTarget

# Deploy to different platforms
deploy_visual_ui("artifact_123", DeploymentTarget.LOCAL_SERVER)
deploy_visual_ui("artifact_123", DeploymentTarget.NETLIFY)
deploy_visual_ui("artifact_123", DeploymentTarget.DOCKER)
deploy_visual_ui("artifact_123", DeploymentTarget.MACOS_APP)
```

### Available Deployment Targets

| Target | Description | Requirements | Cost | Setup Time |
|--------|-------------|--------------|------|------------|
| Local Server | Development server | Python 3.7+ | Free | Instant |
| GitHub Pages | Static hosting | GitHub account | Free | 2-5 min |
| Netlify | Static hosting + CI/CD | Netlify account | Free tier | 1-3 min |
| Vercel | Static hosting + edge | Vercel account | Free tier | 1-3 min |
| Docker | Containerized | Docker | Free | 2-5 min |
| macOS App | Native app | Xcode, macOS | Free | 5-10 min |

### CLI Deployment

```bash
# Generate and deploy to local server
python -m src.iceburg.cli gen-ui "Create a dashboard" --preview

# Deploy existing artifact
python -c "
from src.iceburg.deployment.visual_deployer import deploy_visual_ui, DeploymentTarget
result = deploy_visual_ui('artifact_123', DeploymentTarget.NETLIFY)
print(f'Deployed to: {result.deployment_url}')
"
```

---

## Live Editing

### Real-Time Collaborative Editing

The system supports live editing with WebSocket-based collaboration:

```python
from src.iceburg.editing.live_editor import start_live_editing

# Start live editing session
session_id = start_live_editing("artifact_123", port=8765)
print(f"Live editing session: {session_id}")
```

### Live Editing Features

**1. Real-Time Collaboration**
- Multiple users can edit simultaneously
- WebSocket-based communication
- Conflict resolution

**2. Edit History**
- Complete undo/redo functionality
- Edit operation tracking
- Session persistence

**3. Edit Types**
- Component addition/removal
- Style changes
- Text modifications
- Property updates
- Layout adjustments

**4. Auto-Save**
- Automatic saving of changes
- Version control integration
- Backup and recovery

### Live Editor API

```python
from src.iceburg.editing.live_editor import LiveEditor, EditOperation, EditType

editor = LiveEditor()

# Start session
session_id = editor.start_live_editing("artifact_123")

# Apply edit
edit = EditOperation(
    edit_type=EditType.TEXT_CHANGE,
    component_id="btn_1",
    property_name="text",
    old_value="Click Me",
    new_value="Submit Form",
    timestamp=datetime.now()
)

success = editor.apply_edit(session_id, edit)

# Save session
editor.save_session(session_id)

# Undo last edit
editor.undo_last_edit(session_id)
```

---

## CLI Usage

### Basic Generation

```bash
# Generate simple button
python -m src.iceburg.cli gen-ui "Create a blue button"

# Generate form
python -m src.iceburg.cli gen-ui "Create a contact form with name, email, and submit button"

# Generate dashboard
python -m src.iceburg.cli gen-ui "Create a dashboard with header, sidebar, and main content area"
```

### Backend Selection

```bash
# Generate only HTML5
python -m src.iceburg.cli gen-ui "Create a calculator" --backends html5

# Generate HTML5 and React
python -m src.iceburg.cli gen-ui "Create a todo app" --backends html5 react

# Generate all backends (default)
python -m src.iceburg.cli gen-ui "Create a chat interface" --backends all
```

### Output and Preview

```bash
# Specify output directory
python -m src.iceburg.cli gen-ui "Create a login form" --out-dir ./my_ui

# Launch preview server
python -m src.iceburg.cli gen-ui "Create a landing page" --preview

# Verbose output
python -m src.iceburg.cli gen-ui "Create a data table" --verbose
```

---

## API Usage

### Generate UI

```python
import requests

response = requests.post(
    "http://localhost:8083/api/v1/visual/generate",
    headers={"Authorization": "Bearer YOUR_API_KEY"},
    json={
        "description": "Create a user profile form",
        "backends": ["html5", "react"],
        "project_id": "my_project"
    }
)

result = response.json()
print(f"Artifact ID: {result['artifact_id']}")
print(f"Backends: {result['backends_generated']}")
```

### Preview Generated UI

```python
artifact_id = result['artifact_id']

preview_response = requests.get(
    f"http://localhost:8083/api/v1/visual/{artifact_id}/preview",
    headers={"Authorization": "Bearer YOUR_API_KEY"},
    params={"backend": "html5"}
)

preview_html = preview_response.json()['preview_html']
print(preview_html)
```

### Deploy UI

```python
# Deploy via API (if deployment endpoints are added)
deploy_response = requests.post(
    f"http://localhost:8083/api/v1/visual/{artifact_id}/deploy",
    headers={"Authorization": "Bearer YOUR_API_KEY"},
    json={
        "target": "netlify",
        "config": {
            "custom_domain": "my-app.netlify.app"
        }
    }
)
```

---

## Examples

### Example 1: Complete macOS App

**Input:**
```bash
python -m src.iceburg.cli gen-ui "Create a macOS calculator with number buttons and operations" --backends swiftui
```

**Result:**
- Complete, runnable macOS application
- Native SwiftUI interface
- Professional app bundle structure
- Ready to open and use immediately

**Usage:**
```bash
open ICEBURGCalculator.app
```

### Example 2: Simple Button

**Input:**
```bash
python -m src.iceburg.cli gen-ui "Create a red button that says 'Delete'"
```

**Generated HTML:**
```html
<button id="btn_1" class="iceburg-abc123" aria-label="Delete">Delete</button>
```

**Generated CSS:**
```css
.iceburg-abc123 {
  background: #dc3545;
  color: #ffffff;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
}
```

### Example 2: Contact Form

**Input:**
```bash
python -m src.iceburg.cli gen-ui "Create a contact form with name, email, message fields and submit button"
```

**Generated React Component:**
```tsx
import React from 'react';
import styles from './styles.module.css';

export default function App() {
  const { handleEvent } = useInteractions();
  
  return (
    <form className={styles.form}>
      <input 
        type="text" 
        placeholder="Name" 
        className={styles.input}
        aria-label="Name"
      />
      <input 
        type="email" 
        placeholder="Email" 
        className={styles.input}
        aria-label="Email"
      />
      <textarea 
        placeholder="Message" 
        className={styles.textarea}
        aria-label="Message"
      />
      <button 
        type="submit" 
        className={styles.submit}
        onClick={() => handleEvent("submit_handler")}
      >
        Submit
      </button>
    </form>
  );
}
```

### Example 3: macOS Calculator

**Input:**
```bash
python -m src.iceburg.cli gen-ui "Create a macOS calculator with number buttons and operations"
```

**Generated SwiftUI:**
```swift
import SwiftUI

struct ContentView: View {
    @StateObject private var viewModel = ViewModel()
    
    var body: some View {
        VStack {
            TextField("0", text: $viewModel.display)
                .font(.system(size: 48))
                .multilineTextAlignment(.trailing)
                .padding()
            
            VStack(spacing: 10) {
                HStack(spacing: 10) {
                    Button("C") { viewModel.clear() }
                    Button("±") { viewModel.toggleSign() }
                    Button("%") { viewModel.percentage() }
                    Button("÷") { viewModel.setOperation(.divide) }
                }
                // ... more buttons
            }
        }
        .padding()
    }
}
```

---

## Troubleshooting

### Common Issues

**1. Import Errors**
```
ImportError: No module named 'src.iceburg.iir.visual_tsl'
```
**Solution:** Ensure you're running from the project root directory.

**2. Backend Compilation Fails**
```
Error: Backend html5 not available
```
**Solution:** Check that all backend dependencies are installed.

**3. Contract Validation Fails**
```
Critical: External script loading detected
```
**Solution:** Review generated code and ensure no external scripts are included.

**4. Performance Budget Exceeded**
```
Warning: Bundle size 75KB exceeds 50KB budget
```
**Solution:** Enable code splitting or reduce component complexity.

**5. Red Team Test Failures**
```
Vulnerability: XSS pattern detected
```
**Solution:** Review input sanitization and output encoding.

**6. Live Editing Connection Issues**
```
WebSocket connection failed
```
**Solution:** Check port availability and firewall settings.

### Debug Mode

Enable verbose output for debugging:

```bash
export ICEBURG_VERBOSE=1
python -m src.iceburg.cli gen-ui "Your description" --verbose
```

### Log Files

Check logs for detailed error information:

```bash
tail -f logs/iceburg.log
```

---

## Advanced Usage

### Custom Components

Create custom component specifications:

```python
from src.iceburg.iir.visual_tsl import VisualComponent, ComponentType

custom_component = VisualComponent(
    component_type=ComponentType.CONTAINER,
    id="custom_widget",
    properties={"data-widget": "custom"},
    style=StyleSpec(custom={"border": "2px solid #007bff"}),
    accessibility={"role": "widget", "aria-label": "Custom widget"},
    contracts=["no_external_scripts"]
)
```

### Custom Optimization Rules

Extend the optimizer with custom rules:

```python
from src.iceburg.iir.visual_optimizer import OptimizationRule

class CustomOptimizationRule(OptimizationRule):
    def name(self) -> str:
        return "custom_rule"
    
    def can_apply(self, visual_ir) -> bool:
        return True
    
    def apply(self, visual_ir) -> bool:
        # Custom optimization logic
        return True

# Add to optimizer
optimizer = VisualOptimizer()
optimizer.optimization_rules.append(CustomOptimizationRule())
```

### Custom Backends

Create new backend implementations:

```python
from src.iceburg.iir.backends import BackendType

class FlutterBackend:
    def compile(self, visual_ir):
        # Generate Flutter widgets
        return FlutterArtifacts(...)

# Register with registry
registry = VisualBackendRegistry()
registry.register_backend(BackendType.FLUTTER, FlutterBackend())
```

### Custom Red Team Tests

Add custom security tests:

```python
from src.iceburg.agents.visual_red_team import AttackVector, AttackType

custom_attack = AttackVector(
    attack_type=AttackType.SECURITY_CONTRACT_VIOLATION,
    description="Custom security test",
    malicious_input="malicious_pattern",
    expected_behavior="Should be blocked",
    severity="high"
)

red_team = VisualRedTeam()
red_team.attack_vectors.append(custom_attack)
```

---

## Performance Tips

1. **Use Simple Descriptions**: More specific descriptions generate better results
2. **Enable Optimization**: Always use the visual optimizer for production
3. **Validate Contracts**: Run contract validation to ensure quality
4. **Monitor Bundle Size**: Keep generated UIs under performance budgets
5. **Cache Results**: Store and reuse generated artifacts when possible
6. **Run Red Team Tests**: Regularly test for security vulnerabilities
7. **Use Live Editing**: Iterate quickly with real-time editing

---

## Security Best Practices

1. **Review Generated Code**: Always review generated HTML/CSS/JS
2. **Enable Contract Validation**: Use all security contracts
3. **Run Red Team Tests**: Regular security testing
4. **Sanitize Inputs**: Ensure user inputs are properly sanitized
5. **Use HTTPS**: Always serve generated UIs over HTTPS
6. **Regular Updates**: Keep ICEBURG and dependencies updated
7. **Monitor Deployments**: Track deployed applications for issues

---

## Contributing

To contribute to the Visual Generation system:

1. **Fork the Repository**
2. **Create Feature Branch**: `git checkout -b feature/new-backend`
3. **Add Tests**: Include comprehensive tests for new features
4. **Run Red Team Tests**: Ensure security validation passes
5. **Update Documentation**: Update this guide for new features
6. **Submit Pull Request**: Include description of changes

---

## Support

For support and questions:

- **Documentation**: This guide and inline code comments
- **Issues**: GitHub Issues for bug reports
- **Discussions**: GitHub Discussions for questions
- **Email**: Contact the ICEBURG team

---

**Last Updated:** October 14, 2025  
**Version:** 2.0  
**Status:** Production Ready with Red Team Testing & Live Editing