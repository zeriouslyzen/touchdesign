# ICEBURG Project Structure

## Overview

This document describes the organized structure of the ICEBURG Enterprise AGI Platform project. All files have been organized into logical directories for better maintainability and navigation.

## Directory Structure

```
iceburg/
├── README.md                           # Main project README
├── CHANGELOG.md                        # Project changelog
├── pyproject.toml                      # Python project configuration
├── PROJECT_STRUCTURE.md                # This file
├── ROOT_ORGANIZATION_PLAN.md           # Organization plan documentation
├── .gitignore                          # Git ignore rules
├── 
├── src/                                # Source code
│   ├── iceburg/                        # Main ICEBURG package
│   ├── fast_agi_chatbot/               # Fast AGI chatbot
│   └── data/                           # Source data files
├── 
├── tests/                              # All test files
│   ├── test_basic_functionality.py     # Basic functionality tests
│   ├── test_elite_financial_*.py       # Financial system tests
│   ├── run_tests.py                    # Test runner
│   ├── quantum/                        # Quantum computing tests
│   ├── rl/                             # Reinforcement learning tests
│   ├── hybrid/                         # Hybrid system tests
│   ├── integration/                    # Integration tests
│   └── pipeline/                       # Pipeline tests
├── 
├── scripts/                            # All script files
│   ├── icberg_activation_script.sh     # ICEBURG activation
│   ├── macmini_activation_script.sh    # Mac Mini activation
│   ├── fix_macmini_issues.sh           # Mac Mini issue fixes
│   ├── fix_production_quality.py       # Production quality fixes
│   ├── run_crypto_trading.py           # Crypto trading script
│   ├── install_real_voice.sh           # Voice system installation
│   ├── start_real_money_trading.sh     # Real money trading
│   └── requirements_voice.txt          # Voice requirements
├── 
├── config/                             # All configuration files
│   ├── iceburg_unified.yaml            # Unified configuration
│   ├── icberg_optimized.env            # Optimized environment
│   ├── macmini_config.env              # Mac Mini configuration
│   ├── advanced_research_config.json   # Advanced research config
│   ├── api_config.json                 # API configuration
│   ├── elite_financial_production.yaml # Financial production config
│   ├── enhanced_protocol_config*.json  # Protocol configurations
│   ├── glm45_config.json               # GLM4.5 configuration
│   ├── icberg_maximum_capability.yaml  # Maximum capability config
│   ├── real_money_trading.json         # Real money trading config
│   ├── tracking_config.json            # Tracking configuration
│   ├── trading_config.json             # Trading configuration
│   └── voice_config.json               # Voice configuration
├── 
├── requirements/                       # All requirements files
│   ├── requirements_elite_financial.txt        # Elite financial requirements
│   ├── requirements_elite_financial_data.txt   # Financial data requirements
│   ├── requirements_elite_financial_frozen.txt # Frozen financial requirements
│   ├── requirements_elite_quantum.txt          # Elite quantum requirements
│   ├── requirements_elite_rl.txt               # Elite RL requirements
│   ├── requirements_quantum.txt                # Quantum requirements
│   └── requirements_rl.txt                     # RL requirements
├── 
├── environments/                       # Virtual environments
│   ├── elite_financial_env/            # Elite financial environment
│   ├── sovereign_library_env/          # Sovereign library environment
│   └── venv2/                          # Main virtual environment
├── 
├── data/                               # Data files
│   ├── reports/                        # Report data
│   │   └── production_quality_report.json
│   └── [other data files...]
├── 
├── dist/                               # Distribution files
│   └── apps/                           # Generated applications
│       └── ICEBURGCalculator.app/      # ICEBURG Calculator app
├── 
├── docs/                               # Comprehensive documentation
│   ├── architecture/                   # Architecture documentation
│   │   ├── COMPLETE_ICEBURG_ARCHITECTURE.md
│   │   ├── SYSTEM_ARCHITECTURE.md
│   │   ├── AGENT_ARCHITECTURE.md
│   │   ├── ENHANCED_SWARM_ARCHITECTURE.md
│   │   ├── CIM_STACK_ARCHITECTURE.md
│   │   ├── SELF_IMPROVEMENT_CAPABILITIES.md
│   │   ├── ICEBURG_SYSTEM_ARCHITECTURE_DIAGRAM.md
│   │   ├── COMPONENT_INTERACTION_DIAGRAMS.md
│   │   ├── SYSTEM_FLOW_DIAGRAMS.md
│   │   ├── DEPLOYMENT_ARCHITECTURE.md
│   │   ├── QuantAGI_Technical_Specification.md
│   │   └── README.md
│   ├── assessments/                    # Assessment reports
│   │   ├── ELITE_FINANCIAL_AI_ORACLE_SUMMARY.md
│   │   ├── FINAL_PRODUCTION_QUALITY_REPORT.md
│   │   ├── ICEBURG_AUDIT_REPORT.md
│   │   ├── PRODUCTION_QUALITY_SUMMARY.md
│   │   └── [other assessment files...]
│   ├── guides/                         # User guides
│   │   ├── HIDDEN_FEATURES_LIBRARY.md
│   │   └── [other guide files...]
│   ├── development/                    # Development guides
│   │   ├── ICEBURG_SYNC_STRATEGY.md
│   │   └── [other development files...]
│   └── [other documentation...]
├── 
├── deployment/                         # Deployment configurations
│   ├── docker-compose.yml              # Docker Compose configuration
│   ├── Dockerfile                      # Main Dockerfile
│   ├── Dockerfile.jupyter              # Jupyter Dockerfile
│   ├── start.sh                        # Start script
│   ├── monitoring_dashboard.py         # Monitoring dashboard
│   ├── grafana/                        # Grafana configuration
│   └── prometheus/                     # Prometheus configuration
├── 
├── benchmarks/                         # Performance benchmarks
│   ├── run_benchmarks.py               # Benchmark runner
│   ├── quantum_performance.py          # Quantum benchmarks
│   ├── rl_performance.py               # RL benchmarks
│   ├── hybrid_performance.py           # Hybrid benchmarks
│   └── README.md                       # Benchmark documentation
├── 
├── compliance/                         # Compliance documentation
├── governance/                         # Governance and constitution
│   └── visual_generation_constitution.md
├── legal/                              # Legal documents
│   ├── PARTNERSHIP_NDA.html
│   ├── SIMPLE_PARTNERSHIP_NDA.html
│   └── SIMPLE_PARTNERSHIP_NDA.md
├── monitoring/                         # Monitoring configurations
├── security/                           # Security configurations
├── validation/                         # Validation scripts
├── vectorflow/                         # Vector processing
├── voice/                              # Voice processing
│   ├── docs/                           # Voice documentation
│   └── tests/                          # Voice tests
├── web/                                # Web interface
├── swarm/                              # Swarm systems
│   ├── docs/                           # Swarm documentation
│   └── tests/                          # Swarm tests
├── drone/                              # Drone systems
├── drone_data/                         # Drone data
├── experiments/                        # Experimental code
├── tools/                              # Development tools
│   └── frontend/                       # Frontend tools
├── tutorials/                          # Tutorial notebooks
│   ├── 01_quantum_basics.ipynb
│   └── 02_reinforcement_learning.ipynb
└── _quarantine/                        # Quarantined files
    ├── autonomous_nutrition_research_report.md
    ├── nutrition_research_report.md
    ├── contaminated_data/
    ├── contaminated_docs/
    └── contaminated_tests/
```

## Key Directories

### Source Code (`src/`)
Contains all the main source code for ICEBURG:
- `iceburg/` - Main ICEBURG package with all modules
- `fast_agi_chatbot/` - Fast AGI chatbot implementation
- `data/` - Source data files

### Tests (`tests/`)
All test files organized by category:
- Basic functionality tests
- Financial system tests
- Quantum computing tests
- Reinforcement learning tests
- Hybrid system tests
- Integration tests
- Pipeline tests

### Scripts (`scripts/`)
All executable scripts:
- Activation scripts
- Fix scripts
- Trading scripts
- Installation scripts

### Configuration (`config/`)
All configuration files:
- Main ICEBURG configuration
- Environment configurations
- API configurations
- Trading configurations
- Voice configurations

### Requirements (`requirements/`)
All Python requirements files:
- Elite financial requirements
- Quantum computing requirements
- Reinforcement learning requirements
- Data processing requirements

### Environments (`environments/`)
Virtual environments:
- Elite financial environment
- Sovereign library environment
- Main virtual environment

### Documentation (`docs/`)
Comprehensive documentation organized by category:
- Architecture documentation
- Assessment reports
- User guides
- Development guides
- System documentation

### Deployment (`deployment/`)
Deployment configurations:
- Docker configurations
- Kubernetes configurations
- Monitoring configurations
- Start scripts

### Benchmarks (`benchmarks/`)
Performance benchmarking:
- Quantum performance tests
- RL performance tests
- Hybrid performance tests
- Benchmark runners

## File Organization Principles

1. **Logical Grouping**: Related files are grouped together
2. **Clear Naming**: Directory names clearly indicate their purpose
3. **Hierarchical Structure**: Nested directories for complex categories
4. **Consistent Organization**: Similar file types are organized consistently
5. **Easy Navigation**: Clear structure makes files easy to find
6. **Scalable**: Structure can accommodate new files and categories

## Benefits of This Organization

1. **Clean Root Directory**: Only essential files in root
2. **Easy Navigation**: Clear directory structure
3. **Maintainability**: Related files are grouped together
4. **Professional Structure**: Industry-standard organization
5. **Scalability**: Easy to add new files in correct locations
6. **Team Collaboration**: Clear structure for team members
7. **Documentation**: Comprehensive documentation organization

## Getting Started

1. **For Developers**: Start with `src/` directory for source code
2. **For Testing**: Use `tests/` directory for all test files
3. **For Configuration**: Check `config/` directory for settings
4. **For Documentation**: Browse `docs/` directory for comprehensive docs
5. **For Deployment**: Use `deployment/` directory for deployment configs
6. **For Scripts**: Use `scripts/` directory for executable scripts

## Maintenance

When adding new files:
1. Identify the appropriate directory based on file type and purpose
2. Follow the existing naming conventions
3. Update this documentation if adding new categories
4. Ensure files are placed in the most logical location

---

**Document Version**: 3.0.0  
**Last Updated**: January 2025  
**Maintained By**: Praxis Research & Engineering Inc.
