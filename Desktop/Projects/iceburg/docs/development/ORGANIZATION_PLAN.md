# ICEBURG ROOT DIRECTORY ORGANIZATION PLAN

## CURRENT ISSUES
- Scattered test files in root directory
- Multiple configuration files
- Temporary files cluttering root
- Multiple virtual environments
- Documentation scattered across root

## PROPOSED ORGANIZATION

### 1. ROOT CLEANUP
```
/iceburg/
├── README.md (updated)
├── pyproject.toml (single, clean)
├── requirements*.txt
├── Makefile
├── .gitignore
└── ORGANIZATION_PLAN.md
```

### 2. MOVE TO APPROPRIATE DIRECTORIES

#### Test Files → `/tests/`
- `analyze_iceburg_thinking.py`
- `capture_actual_output.py` 
- `run_comprehensive_tests.py`

#### Temporary Files → `/tmp/` or delete
- `iceburg_3d_simulation_1758438787.json`
- `protein_breakthrough_results.txt`

#### Documentation → `/docs/`
- `HANDOFF_REPORT_2025_01_01.md` → `/docs/handoff/`
- `ICEBURG_AGI_CAPABILITIES_ASSESSMENT_REPORT.md` → `/docs/assessments/`
- `ICEBURG_COMMERCIAL_DEPLOYMENT_GUIDE.md` → `/docs/guides/`
- `ICEBURG_MODEL_STRATEGY.md` → `/docs/guides/`
- `INFRASTRUCTURE_IMPROVEMENTS_SUMMARY.md` → `/docs/development/`

#### Virtual Environments → Consolidate
- Keep only `venv/` (Python 3.11+)
- Remove `venv311/` if redundant

### 3. NEW DIRECTORY STRUCTURE
```
/iceburg/
├── src/                    # Source code
├── tests/                  # All test files
├── docs/                   # All documentation
├── config/                 # Configuration files
├── scripts/                # Utility scripts
├── benchmarks/             # Benchmark suites
├── data/                   # Data storage
├── web/                    # Web interface
├── drone/                  # Drone integration
├── monitoring/             # System monitoring
├── security/               # Security components
├── compliance/             # Compliance documentation
├── governance/             # Governance structures
├── tools/                  # External tools
├── modelfiles/             # Model configurations
├── models/                 # AI models
├── working_scripts/        # Development scripts
├── _quarantine/            # Quarantined files
└── venv/                   # Virtual environment
```

## IMPLEMENTATION STEPS

1. **Create missing directories**
2. **Move files to appropriate locations**
3. **Update import paths**
4. **Clean up redundant files**
5. **Update documentation references**
6. **Test system functionality**

## BENEFITS
- Cleaner root directory
- Better organization
- Easier navigation
- Professional structure
- Reduced clutter
