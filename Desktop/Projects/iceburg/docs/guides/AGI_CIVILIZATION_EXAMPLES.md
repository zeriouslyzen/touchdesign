# AGI Civilization Examples

## Overview

This guide provides comprehensive examples of using ICEBURG's AGI Civilization features for simulating multi-agent societies, world models, and emergent behaviors.

## Table of Contents

1. [Basic Civilization Setup](#basic-civilization-setup)
2. [Multi-Agent Society Examples](#multi-agent-society-examples)
3. [Social Learning and Norm Formation](#social-learning-and-norm-formation)
4. [Resource Economy Simulation](#resource-economy-simulation)
5. [Emergence Detection](#emergence-detection)
6. [Advanced Scenarios](#advanced-scenarios)

## Basic Civilization Setup

### Simple World Initialization

```python
from iceburg.civilization.world_model import AGICivilization, WorldState
from iceburg.civilization.persistent_agents import PersistentAgent, AgentRole
import numpy as np

# Initialize civilization
civilization = AGICivilization(
    world_size=(100.0, 100.0),
    max_agents=50
)

# Initialize with resources
initial_resources = [
    {
        "name": "energy",
        "amount": 1000.0,
        "max_amount": 1000.0,
        "regeneration_rate": 0.1,
        "decay_rate": 0.01
    },
    {
        "name": "materials",
        "amount": 500.0,
        "max_amount": 1000.0,
        "regeneration_rate": 0.05,
        "decay_rate": 0.02
    },
    {
        "name": "information",
        "amount": 200.0,
        "max_amount": 500.0,
        "regeneration_rate": 0.2,
        "decay_rate": 0.1
    }
]

civilization.initialize_civilization(initial_resources)
```

### Adding Agents with Different Personalities

```python
# Create diverse agent population
agent_types = [
    {"role": AgentRole.RESEARCHER, "cooperation": 0.8, "curiosity": 0.9},
    {"role": AgentRole.COORDINATOR, "cooperation": 0.9, "analytical": 0.8},
    {"role": AgentRole.SPECIALIST, "cooperation": 0.6, "persistence": 0.9},
    {"role": AgentRole.GENERALIST, "cooperation": 0.7, "creativity": 0.8}
]

for i, agent_type in enumerate(agent_types):
    for j in range(5):  # 5 agents of each type
        agent = PersistentAgent(
            agent_id=f"{agent_type['role'].value}_{i}_{j}",
            role=agent_type["role"],
            personality_traits={
                "cooperation": agent_type["cooperation"] + np.random.uniform(-0.2, 0.2),
                "curiosity": np.random.uniform(0.5, 1.0),
                "aggression": np.random.uniform(0.1, 0.4),
                "persistence": agent_type.get("persistence", 0.6) + np.random.uniform(-0.2, 0.2),
                "creativity": agent_type.get("creativity", 0.5) + np.random.uniform(-0.2, 0.2),
                "analytical": agent_type.get("analytical", 0.5) + np.random.uniform(-0.2, 0.2)
            }
        )
        
        # Set initial goals
        agent.goals.add_goal(
            description=f"Explore and gather resources",
            priority=GoalPriority.HIGH,
            metadata={"type": "exploration"}
        )
        
        civilization.add_agent(agent)
```

## Multi-Agent Society Examples

### Basic Society Coordination

```python
from iceburg.civilization.agent_society import MultiAgentSociety, SocialLearningSystem

# Create society
society = MultiAgentSociety(max_agents=100)

# Add agents to society
for agent in civilization.agents.values():
    society.add_agent(agent)

# Coordinate resource sharing
sharing_result = society.coordinate_agents(
    "resource_sharing",
    context={"scarcity_threshold": 0.3}
)

print(f"Resource sharing events: {len(sharing_result['sharing_events'])}")
```

### Conflict Resolution

```python
# Simulate conflicts
conflicts = [
    {
        "id": "conflict_1",
        "initiator": "researcher_0_0",
        "target": "coordinator_1_0",
        "options": ["cooperate", "compete", "avoid"]
    },
    {
        "id": "conflict_2", 
        "initiator": "specialist_2_0",
        "target": "generalist_3_0",
        "options": ["share", "hoard", "negotiate"]
    }
]

# Resolve conflicts
resolution_result = society.coordinate_agents(
    "conflict_resolution",
    context={"conflicts": conflicts}
)

print(f"Resolved conflicts: {len(resolution_result['resolutions'])}")
```

### Collective Decision Making

```python
# Collective decision on resource allocation
decision_result = society.coordinate_agents(
    "collective_decision",
    context={
        "options": [
            "equal_distribution",
            "merit_based_distribution", 
            "need_based_distribution",
            "market_based_distribution"
        ]
    }
)

print(f"Collective decision: {decision_result['decision']}")
print(f"Vote distribution: {decision_result['vote_counts']}")
```

## Social Learning and Norm Formation

### Social Learning System

```python
# Initialize social learning
social_learning = SocialLearningSystem()

# Record interactions
for i in range(100):
    agent_a = f"agent_{i % 20}"
    agent_b = f"agent_{(i + 1) % 20}"
    
    # Simulate interaction outcome
    cooperation = np.random.random() < 0.7  # 70% cooperation rate
    reward = np.random.uniform(0.1, 1.0) if cooperation else np.random.uniform(-0.5, 0.1)
    
    interaction_id = social_learning.record_interaction(
        agent_a=agent_a,
        agent_b=agent_b,
        interaction_type="resource_trading",
        outcome="cooperation" if cooperation else "defection",
        reward=reward
    )

# Get learning statistics
stats = social_learning.get_social_learning_stats()
print(f"Cooperation rate: {stats['learning_stats']['cooperation_rate']:.2f}")
print(f"Total interactions: {stats['learning_stats']['total_interactions']}")
```

### Norm Formation

```python
# Form social norms
cooperation_norm = social_learning.form_norm(
    norm_type=NormType.COOPERATION,
    description="Agents should cooperate in resource sharing",
    strength=0.8,
    enforcement_rate=0.2
)

punishment_norm = social_learning.form_norm(
    norm_type=NormType.PUNISHMENT,
    description="Defectors should be punished",
    strength=0.6,
    enforcement_rate=0.1
)

reward_norm = social_learning.form_norm(
    norm_type=NormType.REWARD,
    description="Cooperators should be rewarded",
    strength=0.7,
    enforcement_rate=0.15
)

# Enforce norms
for agent_id in ["agent_0", "agent_1", "agent_2"]:
    for target_id in ["agent_3", "agent_4", "agent_5"]:
        # Check if should punish
        if social_learning.should_punish_agent(agent_id, target_id):
            social_learning.enforce_norm(punishment_norm, agent_id, target_id)
        
        # Check if should reward
        if social_learning.should_reward_agent(agent_id, target_id):
            social_learning.enforce_norm(reward_norm, agent_id, target_id)
```

### Peer Imitation

```python
# Get successful peer models
for agent_id in ["agent_0", "agent_1", "agent_2"]:
    peers = social_learning.get_peer_success_models(agent_id, top_k=3)
    print(f"Agent {agent_id} top peers: {peers}")
    
    # Check if should imitate
    for peer_id, success_score in peers:
        if social_learning.should_imitate_peer(agent_id, peer_id):
            print(f"Agent {agent_id} imitating {peer_id} (success: {success_score:.2f})")
```

## Resource Economy Simulation

### Resource Trading

```python
# Simulate resource trading
trading_events = []

for step in range(100):
    # Get world state
    world_state = civilization.world_state.get_world_state()
    
    # Agents decide actions based on perceptions
    perceptions = civilization._get_all_perceptions()
    actions = civilization._decide_actions(perceptions)
    
    # Execute actions
    civilization.world_state.apply_actions(actions)
    
    # Record trading events
    for action in actions:
        if action.get("type") == "trade":
            trading_events.append({
                "step": step,
                "agent": action["agent_id"],
                "resource": action["resource"],
                "amount": action["amount"],
                "price": action.get("price", 1.0)
            })
    
    # Update world
    civilization.world_state.update_world()

print(f"Total trading events: {len(trading_events)}")
```

### Market Dynamics

```python
# Analyze market dynamics
resource_prices = {}
for event in trading_events:
    resource = event["resource"]
    if resource not in resource_prices:
        resource_prices[resource] = []
    resource_prices[resource].append(event["price"])

# Calculate price trends
for resource, prices in resource_prices.items():
    if len(prices) > 10:
        trend = np.polyfit(range(len(prices)), prices, 1)[0]
        print(f"{resource} price trend: {trend:.4f}")
```

## Emergence Detection

### Pattern Recognition

```python
from iceburg.civilization.world_model import EmergenceDetector

# Initialize emergence detector
emergence_detector = EmergenceDetector()

# Run simulation and detect emergence
emergence_events = []

for step in range(1000):
    # Update world
    civilization.world_state.update_world()
    
    # Check for emergence
    events = emergence_detector.check(civilization.world_state)
    if events:
        emergence_events.extend(events)
        print(f"Step {step}: {len(events)} emergence events detected")

print(f"Total emergence events: {len(emergence_events)}")
```

### Social Emergence

```python
# Detect social patterns
social_patterns = []

# Analyze cooperation patterns
cooperation_history = []
for agent in civilization.agents.values():
    if hasattr(agent, 'cooperation_history'):
        cooperation_history.extend(agent.cooperation_history)

# Detect cooperation clusters
if len(cooperation_history) > 100:
    cooperation_rate = sum(cooperation_history) / len(cooperation_history)
    if cooperation_rate > 0.8:
        social_patterns.append({
            "type": "high_cooperation",
            "rate": cooperation_rate,
            "description": "Society developed high cooperation norms"
        })

print(f"Social patterns detected: {len(social_patterns)}")
```

## Advanced Scenarios

### Complex Resource Scarcity

```python
# Create scarcity scenario
scarcity_resources = [
    {
        "name": "energy",
        "amount": 100.0,  # Reduced from 1000
        "max_amount": 1000.0,
        "regeneration_rate": 0.01,  # Reduced regeneration
        "decay_rate": 0.05  # Increased decay
    },
    {
        "name": "materials", 
        "amount": 50.0,  # Reduced from 500
        "max_amount": 1000.0,
        "regeneration_rate": 0.005,
        "decay_rate": 0.03
    }
]

# Reinitialize with scarcity
civilization.world_state.initialize_world(scarcity_resources)

# Run simulation
results = civilization.simulate({
    "scarcity_level": "high",
    "cooperation_required": True,
    "competition_allowed": True
}, steps=2000)

print(f"Scarcity simulation results:")
print(f"Emergence events: {len(results['emergence_events'])}")
print(f"Social norms: {len(results['social_norms'])}")
```

### Multi-Species Society

```python
# Create different agent species
species_configs = [
    {
        "name": "cooperators",
        "cooperation": 0.9,
        "aggression": 0.1,
        "population": 20
    },
    {
        "name": "competitors", 
        "cooperation": 0.3,
        "aggression": 0.8,
        "population": 15
    },
    {
        "name": "explorers",
        "cooperation": 0.6,
        "curiosity": 0.9,
        "population": 10
    }
]

# Create multi-species population
for species in species_configs:
    for i in range(species["population"]):
        agent = PersistentAgent(
            agent_id=f"{species['name']}_{i}",
            personality_traits={
                "cooperation": species["cooperation"] + np.random.uniform(-0.1, 0.1),
                "aggression": species.get("aggression", 0.3) + np.random.uniform(-0.1, 0.1),
                "curiosity": species.get("curiosity", 0.5) + np.random.uniform(-0.1, 0.1)
            }
        )
        civilization.add_agent(agent)

# Run multi-species simulation
results = civilization.simulate({
    "species_diversity": True,
    "inter_species_cooperation": True,
    "resource_competition": True
}, steps=1500)
```

### Dynamic Environment

```python
# Create dynamic environment with events
def create_environmental_event(world_state, event_type, magnitude):
    """Create environmental events that affect the world."""
    if event_type == "resource_boom":
        # Increase resource regeneration
        for resource in world_state.resources.values():
            resource.regeneration_rate *= (1 + magnitude)
    
    elif event_type == "resource_crash":
        # Decrease resource amounts
        for resource in world_state.resources.values():
            resource.amount *= (1 - magnitude)
    
    elif event_type == "cooperation_boost":
        # Increase cooperation tendencies
        for agent in civilization.agents.values():
            agent.personality_traits["cooperation"] = min(1.0, 
                agent.personality_traits["cooperation"] + magnitude)

# Run simulation with events
for step in range(2000):
    # Update world
    civilization.world_state.update_world()
    
    # Trigger events
    if step % 200 == 0 and step > 0:
        event_type = np.random.choice(["resource_boom", "resource_crash", "cooperation_boost"])
        magnitude = np.random.uniform(0.1, 0.5)
        create_environmental_event(civilization.world_state, event_type, magnitude)
        print(f"Step {step}: {event_type} event with magnitude {magnitude:.2f}")
    
    # Continue simulation...
```

## Monitoring and Analysis

### Real-time Monitoring

```python
# Monitor civilization in real-time
def monitor_civilization(civilization, interval=100):
    """Monitor civilization state at regular intervals."""
    for step in range(0, 2000, interval):
        # Get current state
        world_state = civilization.world_state.get_world_state()
        society_stats = civilization.society.get_society_stats()
        
        print(f"\n--- Step {step} ---")
        print(f"Resources: {world_state['num_resources']}")
        print(f"Agents: {society_stats['society_stats']['active_agents']}")
        print(f"Cooperation rate: {society_stats['society_stats']['cooperation_rate']:.2f}")
        
        # Check for emergence
        emergence_events = civilization.emergence_detector.check(civilization.world_state)
        if emergence_events:
            print(f"Emergence events: {len(emergence_events)}")

# Run monitoring
monitor_civilization(civilization)
```

### Data Export

```python
import json
import pandas as pd

# Export simulation data
def export_simulation_data(civilization, filename="simulation_data.json"):
    """Export comprehensive simulation data."""
    data = {
        "world_state": civilization.world_state.get_world_state(),
        "society_stats": civilization.society.get_society_stats(),
        "agent_profiles": {
            agent_id: agent.get_agent_profile()
            for agent_id, agent in civilization.agents.items()
        }
    }
    
    with open(filename, 'w') as f:
        json.dump(data, f, indent=2, default=str)
    
    print(f"Simulation data exported to {filename}")

# Export data
export_simulation_data(civilization)
```

## Best Practices

### Performance Optimization

1. **Agent Population**: Start with 10-50 agents, scale up gradually
2. **Simulation Steps**: Use 1000-5000 steps for meaningful results
3. **Resource Management**: Balance resource scarcity and abundance
4. **Memory Management**: Monitor memory usage for long simulations

### Parameter Tuning

1. **Cooperation Rates**: Start with 0.6-0.8 for stable societies
2. **Resource Regeneration**: Balance with consumption rates
3. **Social Learning**: Use moderate rates (0.1-0.3) for gradual adaptation
4. **Norm Enforcement**: Start with low rates (0.05-0.15) to avoid over-punishment

### Debugging

1. **Monitor Emergence**: Track emergence events for interesting behaviors
2. **Check Cooperation**: Monitor cooperation rates for social stability
3. **Resource Balance**: Ensure resources don't deplete too quickly
4. **Agent Goals**: Verify agents have meaningful goals

This guide provides comprehensive examples for using ICEBURG's AGI Civilization features. Experiment with different parameters and scenarios to explore emergent behaviors and social dynamics.
