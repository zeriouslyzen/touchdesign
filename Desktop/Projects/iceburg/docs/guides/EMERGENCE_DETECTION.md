# ICEBURG Emergence Detection and Unified Memory

## Overview

ICEBURG now includes a comprehensive emergence detection and unified memory system that enables autonomous learning, structured telemetry, and intelligent experimentation across agents and swarms.

## Core Components

### UnifiedMemory System

**Purpose**: Structured event logging and vector indexing for autonomous learning

**Features**:
- **JSONL Event Logs**: Append-only logs with structured schemas
- **Chroma Vector Storage**: Semantic search and retrieval capabilities
- **Safe Local Embeddings**: Deterministic fallback when network unavailable
- **Namespace Organization**: events, artifacts, summaries, policies

**Event Schema**:
```json
{
  "timestamp": "2025-10-21T07:36:47.417982",
  "run_id": "architect",
  "agent_id": "architect", 
  "task_id": "plan",
  "event_type": "request",
  "payload": {"text": "I want a VS Code IDE..."},
  "tokens_in": 150,
  "tokens_out": 1200,
  "duration_ms": 2500
}
```

### Emergence Detectors

**Novelty Detection**:
- Calculates embedding distance to historical nearest neighbors
- Higher distance indicates more novel solutions
- Uses top-k averaging for stability

**Surprise Detection**:
- Compares observed performance vs. baseline expectations
- Positive deltas indicate surprising improvements
- Normalized scoring with heuristic scaling

**Compression Gain**:
- Measures information retention in summaries
- Combines length ratio with Jaccard similarity
- Favors high compression with content preservation

**CoT Diversity**:
- Analyzes chain-of-thought diversity across swarm traces
- Uses pairwise cosine distance between trace embeddings
- Higher diversity indicates more creative problem-solving

**Episode Detection**:
- Windowed thresholds with hysteresis for emergence events
- Emits `emergence_episode_start/end` events
- Prevents false positives from noise

### GlobalWorkspace Pub/Sub

**Purpose**: Real-time agent coordination and telemetry broadcasting

**Topics**:
- `telemetry/*`: Runtime events and metrics
- `emergence/*`: Emergence detection results
- `swarm/*`: Multi-agent coordination
- `memory/*`: Memory operations and retrieval

**Capabilities**:
- Event routing and topic-based subscriptions
- Retention policies and cleanup
- Cross-agent communication and coordination

### AblationRunner

**Purpose**: Controlled experiments for model optimization

**Experiment Types**:
- **Model Size Grids**: small, base, large model comparisons
- **Swarm Size Experiments**: 1, 4, 8, 16 agent configurations
- **Prompt Compression**: 0.0, 0.3, 0.5, 0.7 compression ratios
- **Tool Usage Toggles**: Enable/disable specific capabilities

**Output**:
- Structured metrics in `experiments/*.jsonl`
- Vectorized summaries for retrieval
- Comparative analysis and recommendations

## Integration Points

### Architect Agent Integration

**Telemetry Emission**:
- Request analysis and pattern detection
- Code generation progress and completion
- Error handling and fallback strategies

**Memory Logging**:
- Structured event logging at key phases
- Pattern analysis and complexity scoring
- Output quality and success metrics

### RedTeam Security Integration

**Policy Hit Logging**:
- Risky API usage detection
- Network security violations
- Privacy key requirements
- UI regression detection

**Memory Indexing**:
- Security policy violations indexed for analysis
- Pattern recognition for future prevention
- Compliance tracking and reporting

### Web API Integration

**Endpoints**:
- `POST /api/telemetry`: Accept structured events
- `GET /api/experiments`: List available experiments
- `GET /api/emergence/episodes`: Retrieve emergence events
- `GET /api/health`: System status and metrics

**Remote Telemetry**:
- Client applications can send events
- Structured logging and indexing
- Cross-platform coordination

## Usage Examples

### Basic Telemetry

```python
from iceburg.telemetry import Telemetry

# Emit structured event
Telemetry.write("app_started", {
    "app_type": "ide",
    "features": ["monaco", "terminal"],
    "complexity": "high"
}, run_id="web_generation", agent_id="architect")
```

### Memory Retrieval

```python
from iceburg.memory.unified_memory import UnifiedMemory

memory = UnifiedMemory()
# Search for similar past solutions
results = memory.search("events", "IDE generation with Monaco editor", k=5)
```

### Ablation Experiments

```python
from iceburg.experiments.ablation_runner import AblationRunner, AblationConfig

runner = AblationRunner()
config = AblationConfig(
    run_id="ide_optimization",
    grid={
        "model_size": ["small", "base"],
        "swarm_size": [1, 4, 8],
        "prompt_compression": [0.0, 0.3]
    },
    task="generate_ide"
)
results_path = runner.run(config)
```

### Emergence Detection

```python
from iceburg.emergence.detectors import NoveltyDetector, EpisodeDetector

# Detect novel solutions
novelty = NoveltyDetector()
score = novelty.score(embedding_distances)

# Detect emergence episodes
episode_detector = EpisodeDetector()
episode_event = episode_detector.step(emergence_metrics)
```

## Configuration

### Environment Variables

```bash
# Embeddings backend
ICEBURG_EMBEDDINGS_BACKEND=minilm  # or ollama

# Memory paths
ICEBURG_MEMORY_PATH=/path/to/memory
ICEBURG_CHROMA_PATH=/path/to/chroma

# Telemetry settings
ICEBURG_TELEMETRY_ENABLED=true
ICEBURG_EMERGENCE_DETECTION=true
```

### Memory Namespaces

- **events**: Runtime telemetry and agent events
- **artifacts**: Generated code and documentation
- **summaries**: Processed insights and learnings
- **policies**: Security and compliance data

## Validation and Metrics

### Success Criteria

**Emergence Detection**:
- Novelty scores > 0.6 for innovative solutions
- Surprise scores > 0.5 for unexpected improvements
- Episode detection for significant breakthroughs

**Memory Effectiveness**:
- Retrieval improves subsequent run quality
- Cross-run learning and adaptation
- Pattern recognition and prevention

**Ablation Results**:
- Swarm size improvements over single agents
- Model size optimization recommendations
- Prompt compression effectiveness

### Monitoring

**Real-time Metrics**:
- Event throughput and latency
- Memory usage and indexing performance
- Emergence episode frequency and quality

**Historical Analysis**:
- Trend analysis across runs
- Learning curve progression
- Optimization recommendations

## Future Enhancements

### Advanced Features

**Machine Learning Integration**:
- Predictive emergence detection
- Automated parameter optimization
- Cross-domain knowledge transfer

**Enterprise Capabilities**:
- Multi-tenant memory isolation
- Advanced analytics and reporting
- Integration with external systems

**Scalability**:
- Distributed memory systems
- Real-time streaming analytics
- Global knowledge sharing

The ICEBURG emergence detection and unified memory system provides a foundation for autonomous learning, intelligent experimentation, and continuous improvement across all agent interactions and system capabilities.