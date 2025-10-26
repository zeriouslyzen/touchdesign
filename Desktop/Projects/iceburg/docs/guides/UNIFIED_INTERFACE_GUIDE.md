# ICEBURG Unified Interface Guide

## Overview

The ICEBURG Unified Interface provides a single entry point for all ICEBURG capabilities with intelligent mode detection and routing. This guide covers the unified interface, mode detection, and usage examples.

## Features

- **Auto-Mode Detection**: Automatically detects the appropriate processing mode based on query content
- **Performance Optimization**: Fast path routing for simple queries (30s target)
- **Intelligent Caching**: Semantic similarity caching with Redis backend
- **Parallel Execution**: Enhanced parallel agent execution with dependency graphs
- **AGI Civilization**: World model simulation with multi-agent systems

## Modes

### 1. Research Mode
**Trigger**: "Analyze quantum computing applications", "research", "investigate", "study"

**Features**:
- Full ICEBURG protocol with emergence detection
- Comprehensive analysis with all agents
- Deep reasoning and synthesis
- Target time: 4-6 minutes

**Example**:
```bash
iceburg research "Analyze the potential applications of quantum computing in drug discovery"
```

### 2. Chat Mode
**Trigger**: "What is X?", "explain", "define", "quick", "simple"

**Features**:
- Fast reflexive responses (30s target)
- LRU cache for common queries
- Complexity scoring for routing
- Early termination for simple queries

**Example**:
```bash
iceburg chat "What is machine learning?"
```

### 3. Software Lab
**Trigger**: "Build a calculator app", "create", "develop", "generate"

**Features**:
- Application generation with Architect
- Think Tank collaboration
- Multi-platform support
- Code signing and packaging

**Example**:
```bash
iceburg build "Create a VS Code-like IDE with terminal integration"
```

### 4. Science Lab
**Trigger**: "Design experiment for Y", "hypothesis", "test", "scientific"

**Features**:
- Oracle integration for scientific analysis
- Hypothesis testing
- Experimental design
- Data analysis

**Example**:
```bash
iceburg science "Design an experiment to test the effects of temperature on enzyme activity"
```

### 5. AGI Civilization
**Trigger**: "Simulate agent society", "multi-agent", "AGI civilization", "world model"

**Features**:
- World model simulation
- Multi-agent social dynamics
- Resource economy
- Social norm formation
- Emergence detection

**Example**:
```bash
iceburg simulate "Create a society of 50 agents with resource trading and cooperation mechanisms"
```

## Usage

### Command Line Interface

```bash
# Research mode
iceburg research "Your research query"

# Chat mode
iceburg chat "Your question"

# Software generation
iceburg build "Your app description"

# Scientific analysis
iceburg science "Your experiment design"

# AGI civilization simulation
iceburg simulate "Your civilization specification"
```

### Python API

```python
from iceburg.unified_interface import UnifiedICEBURG

# Initialize
iceburg = UnifiedICEBURG()

# Process query
result = await iceburg.process("Your query here")

# Get mode information
modes = iceburg.get_mode_info()

# Get system status
status = await iceburg.get_status()
```

### Web Interface

```bash
# Start web server
python web/iceburg_web_interface.py

# Access at http://localhost:8000
```

## Configuration

### Unified Configuration

The system uses a single configuration file: `config/iceburg_unified.yaml`

```yaml
mode: "unified"  # auto-detect intent

performance:
  redis_enabled: true
  parallel_execution: true
  cache_ttl: 3600
  target_latency_ms: 500

civilization:
  enabled: true
  max_agents: 100
  social_learning: true
  norm_formation: true
  resource_economy: true

learning:
  autonomous: true
  human_oversight: true
  approval_threshold: "major_changes"
```

### Presets

```yaml
presets:
  research:
    mode: "research"
    performance.parallel_execution: true
    civilization.enabled: false
    learning.autonomous: true
  
  chat:
    mode: "chat"
    performance.target_latency_ms: 300
    civilization.enabled: false
    learning.autonomous: false
  
  software:
    mode: "software"
    templates.unity_ml: true
    templates.react_native: true
    security.red_team_analysis: true
```

## Performance Optimization

### Caching System

The system includes intelligent caching with semantic similarity:

```python
from iceburg.caching.redis_intelligence import IntelligentCache

cache = IntelligentCache()
result = await cache.get_or_compute(
    query="Your query",
    compute_fn=your_function,
    ttl=3600
)
```

### Parallel Execution

Enhanced parallel execution with dependency graphs:

```python
from iceburg.parallel_execution import ParallelExecutionEngine, AgentTask

engine = ParallelExecutionEngine()
tasks = [
    AgentTask(
        name="surveyor",
        function=surveyor_function,
        dependencies=[],
        timeout=300.0
    ),
    AgentTask(
        name="synthesist",
        function=synthesist_function,
        dependencies=["surveyor"],
        timeout=300.0
    )
]

results = await engine.execute_agents(tasks, query)
```

### Fast Path Routing

Simple queries are routed to fast path for 30s responses:

```python
from iceburg.integration.reflexive_routing import ReflexiveRoutingSystem

routing = ReflexiveRoutingSystem()
decision = routing.route_query("What is AI?")
```

## AGI Civilization Features

### World Model

```python
from iceburg.civilization.world_model import AGICivilization

civilization = AGICivilization()
civilization.initialize_civilization()

# Simulate for 1000 steps
results = civilization.simulate({
    "max_agents": 50,
    "resource_types": ["energy", "materials", "information"],
    "cooperation_mechanisms": ["punishment", "reward", "imitation"]
}, steps=1000)
```

### Multi-Agent Society

```python
from iceburg.civilization.agent_society import MultiAgentSociety
from iceburg.civilization.persistent_agents import PersistentAgent

society = MultiAgentSociety(max_agents=100)

# Add agents
agent = PersistentAgent(
    role=AgentRole.RESEARCHER,
    personality_traits={"cooperation": 0.8, "curiosity": 0.9}
)
society.add_agent(agent)

# Coordinate agents
result = society.coordinate_agents("resource_sharing", context)
```

### Social Learning

```python
from iceburg.civilization.agent_society import SocialLearningSystem

learning = SocialLearningSystem()

# Record interaction
interaction_id = learning.record_interaction(
    agent_a="agent_1",
    agent_b="agent_2",
    interaction_type="cooperation",
    outcome="success",
    reward=0.8
)

# Get peer success models
peers = learning.get_peer_success_models("agent_1", top_k=3)
```

## Monitoring and Statistics

### Performance Metrics

```python
# Get unified interface stats
stats = iceburg.get_performance_stats()

# Get cache statistics
cache_stats = cache.get_cache_stats()

# Get routing statistics
routing_stats = routing.get_routing_statistics()

# Get parallel execution stats
parallel_stats = engine.get_execution_stats()
```

### Civilization Monitoring

```python
# Get world state
world_state = civilization.world_state.get_world_state()

# Get society statistics
society_stats = society.get_society_stats()

# Get agent profiles
agent_profile = agent.get_agent_profile()
```

## Examples

### Complete Research Workflow

```python
from iceburg.unified_interface import UnifiedICEBURG

iceburg = UnifiedICEBURG()

# Research query
result = await iceburg.process(
    "Analyze the potential of quantum computing for optimization problems",
    context={"domain": "quantum_computing", "complexity": "high"}
)

print(f"Mode: {result['mode']}")
print(f"Result: {result['result']}")
```

### AGI Civilization Simulation

```python
from iceburg.civilization.world_model import AGICivilization
from iceburg.civilization.persistent_agents import PersistentAgent, AgentRole

# Initialize civilization
civilization = AGICivilization()
civilization.initialize_civilization([
    {"name": "energy", "amount": 1000, "max_amount": 1000},
    {"name": "materials", "amount": 500, "max_amount": 1000}
])

# Add agents
for i in range(10):
    agent = PersistentAgent(
        role=AgentRole.RESEARCHER,
        personality_traits={
            "cooperation": np.random.uniform(0.3, 0.9),
            "curiosity": np.random.uniform(0.5, 1.0)
        }
    )
    civilization.add_agent(agent)

# Simulate
results = civilization.simulate({
    "cooperation_mechanisms": ["punishment", "reward", "imitation"],
    "resource_scarcity": 0.3
}, steps=1000)

print(f"Emergence events: {len(results['emergence_events'])}")
print(f"Social norms: {len(results['social_norms'])}")
```

## Troubleshooting

### Common Issues

1. **Mode Detection Issues**
   - Check query complexity and keywords
   - Use explicit mode specification if needed

2. **Performance Issues**
   - Enable Redis caching
   - Check parallel execution settings
   - Monitor cache hit rates

3. **Civilization Simulation Issues**
   - Check agent initialization
   - Verify world state setup
   - Monitor resource availability

### Debug Mode

```bash
# Enable verbose output
iceburg research "Your query" --verbose

# Check system status
iceburg status

# Get performance statistics
iceburg stats
```

## Advanced Configuration

### Custom Mode Detection

```python
# Add custom patterns
iceburg.mode_patterns['custom'] = [
    r'custom.*pattern',
    r'specific.*keyword'
]
```

### Performance Tuning

```yaml
performance:
  redis_enabled: true
  parallel_execution: true
  cache_ttl: 3600
  target_latency_ms: 500
  fast_path_threshold: 0.3
```

### Civilization Parameters

```yaml
civilization:
  enabled: true
  max_agents: 100
  social_learning: true
  norm_formation: true
  resource_economy: true
  world_model: "genie3"
  simulation_steps: 1000
  emergence_detection: true
```

This guide provides comprehensive coverage of the ICEBURG Unified Interface and AGI Civilization features. For more detailed information, refer to the specific module documentation.
