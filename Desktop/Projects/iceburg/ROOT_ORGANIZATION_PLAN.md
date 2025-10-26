# ICEBURG Root Directory Organization Plan

## Current Issues

The root directory contains many files that should be organized into proper subdirectories:

### Files Currently in Root (Need Organization)

#### Documentation Files (Move to docs/)
- `ELITE_FINANCIAL_AI_ORACLE_SUMMARY.md` → `docs/assessments/`
- `FINAL_PRODUCTION_QUALITY_REPORT.md` → `docs/assessments/`
- `HIDDEN_FEATURES_LIBRARY.md` → `docs/guides/`
- `ICEBURG_AUDIT_REPORT.md` → `docs/assessments/`
- `ICEBURG_SYNC_STRATEGY.md` → `docs/development/`
- `PRODUCTION_QUALITY_SUMMARY.md` → `docs/assessments/`
- `QuantAGI_Technical_Specification.md` → `docs/architecture/`

#### Test Files (Move to tests/)
- `test_basic_functionality.py` → `tests/`
- `test_elite_financial_complete.py` → `tests/`
- `test_elite_financial_final.py` → `tests/`
- `run_tests.py` → `tests/`

#### Script Files (Move to scripts/)
- `fix_macmini_issues.sh` → `scripts/`
- `fix_production_quality.py` → `scripts/`
- `icberg_activation_script.sh` → `scripts/`
- `macmini_activation_script.sh` → `scripts/`
- `run_crypto_trading.py` → `scripts/`

#### Configuration Files (Move to config/)
- `icberg_optimized.env` → `config/`
- `macmini_config.env` → `config/`

#### Data Files (Move to data/)
- `production_quality_report.json` → `data/reports/`

#### Requirements Files (Move to requirements/)
- `requirements_elite_financial_data.txt` → `requirements/`
- `requirements_elite_financial_frozen.txt` → `requirements/`
- `requirements_elite_financial.txt` → `requirements/`
- `requirements_elite_quantum.txt` → `requirements/`
- `requirements_elite_rl.txt` → `requirements/`
- `requirements_quantum.txt` → `requirements/`
- `requirements_rl.txt` → `requirements/`

#### Environment Directories (Move to environments/)
- `elite_financial_env/` → `environments/`
- `sovereign_library_env/` → `environments/`
- `venv 2/` → `environments/`

#### Build/Distribution Files (Move to dist/)
- `dist/ICEBURGCalculator.app/` → `dist/apps/`

## Proposed New Root Structure

```
iceburg/
├── README.md                           # Main project README
├── CHANGELOG.md                        # Project changelog
├── pyproject.toml                      # Python project configuration
├── .gitignore                          # Git ignore rules
├── .env.example                        # Environment variables example
├── 
├── src/                                # Source code
├── tests/                              # All test files
├── scripts/                            # All script files
├── config/                             # All configuration files
├── requirements/                       # All requirements files
├── environments/                       # Virtual environments
├── data/                               # Data files
├── dist/                               # Distribution files
├── docs/                               # All documentation
├── deployment/                         # Deployment configurations
├── benchmarks/                         # Performance benchmarks
├── compliance/                         # Compliance documentation
├── governance/                         # Governance and constitution
├── legal/                              # Legal documents
├── monitoring/                         # Monitoring configurations
├── security/                           # Security configurations
├── validation/                         # Validation scripts
├── vectorflow/                         # Vector processing
├── voice/                              # Voice processing
├── web/                                # Web interface
├── swarm/                              # Swarm systems
├── drone/                              # Drone systems
├── drone_data/                         # Drone data
├── experiments/                        # Experimental code
├── tools/                              # Development tools
├── tutorials/                          # Tutorial notebooks
├── _quarantine/                        # Quarantined files
└── docs/                               # Comprehensive documentation
    ├── architecture/                   # Architecture documentation
    ├── assessments/                    # Assessment reports
    ├── benchmarks/                     # Benchmark documentation
    ├── development/                    # Development guides
    ├── guides/                         # User guides
    ├── handoff/                        # Project handoff docs
    ├── project/                        # Project documentation
    ├── research/                       # Research documentation
    ├── system/                         # System documentation
    ├── tests/                          # Test documentation
    └── examples/                       # Code examples
```

## Organization Steps

### Phase 1: Create Missing Directories
1. Create `requirements/` directory
2. Create `environments/` directory
3. Create `data/reports/` subdirectory
4. Create `dist/apps/` subdirectory

### Phase 2: Move Documentation Files
1. Move assessment reports to `docs/assessments/`
2. Move guides to `docs/guides/`
3. Move architecture docs to `docs/architecture/`
4. Move development docs to `docs/development/`

### Phase 3: Move Test Files
1. Move all test files to `tests/`
2. Update test imports and paths

### Phase 4: Move Script Files
1. Move all script files to `scripts/`
2. Update script paths and references

### Phase 5: Move Configuration Files
1. Move environment files to `config/`
2. Move requirements files to `requirements/`
3. Move environment directories to `environments/`

### Phase 6: Move Data Files
1. Move data files to appropriate `data/` subdirectories
2. Move distribution files to `dist/`

### Phase 7: Update References
1. Update all file references in documentation
2. Update import statements in code
3. Update configuration file paths
4. Update README files

### Phase 8: Clean Up Root
1. Remove empty directories
2. Update main README.md
3. Verify all files are in correct locations

## Benefits of This Organization

1. **Clean Root Directory**: Only essential files in root
2. **Logical Grouping**: Related files grouped together
3. **Easy Navigation**: Clear directory structure
4. **Maintainability**: Easier to find and update files
5. **Professional Structure**: Industry-standard organization
6. **Scalability**: Easy to add new files in correct locations

## Files to Keep in Root

- `README.md` - Main project documentation
- `CHANGELOG.md` - Project changelog
- `pyproject.toml` - Python project configuration
- `.gitignore` - Git ignore rules
- `.env.example` - Environment variables example (to be created)

## Files to Remove from Root

All other files should be moved to appropriate subdirectories as outlined above.
