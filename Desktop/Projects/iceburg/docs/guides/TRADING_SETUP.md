## ICEBURG Trading Setup (Paper Mode)

### Prerequisites
- Python environment for ICEBURG
- Ensure `config/trading_config.json` exists (defaults are provided)

### Quick Start (Paper)
```bash
python -m src.iceburg.trading.cli paper --symbols BTC/USDC,ETH/USDC --duration 10
```

### Inputs
- Oracle output (optional):
  - Text with lines like: `BUY BTC/USDC (conf 0.7)`
  - Or JSON with `trade_signals` array

### Outputs
- Reports: `data/trading/reports/paper_report_<ts>.json`
- Contains equity, cash, positions, decisions, prices

### Next Steps
- Add CEX (ccxt) and DEX (web3/Uniswap) adapters
- Turn on strict risk and production logging
- Move from paper to sandbox/live incrementally

### Live Trading Setup

#### Environment Variables
Set in `security/.env`:
```
WALLET_ADDRESS=your_eth_address
PRIVATE_KEY=your_private_key
BASE_PROVIDER_URL=https://base-mainnet.g.alchemy.com/v2/YOUR_KEY

COINBASE_API_KEY=your_key
COINBASE_API_SECRET=your_secret

ALPACA_API_KEY=your_key
ALPACA_API_SECRET=your_secret
```

#### Run Live
```bash
python -m src.iceburg.trading.cli live-dex --oracle-text path/to/signals.txt --interval 60
python -m src.iceburg.trading.cli live-cex --oracle-text path/to/signals.txt --interval 60
python -m src.iceburg.trading.cli live-stocks --oracle-text path/to/signals.txt --interval 60
```

**Warning**: Live trading risks real capital. Use small sizes and monitor.

### Backtesting
Example:
```python
ohlcv = {
    'BTC/USDC': [
        {'open':60000, 'high':61000, 'low':59000, 'close':60500, 'volume':100, 'timestamp':1},
        # more bars
    ]
}
def gen_signals(bar):
    return [TradeSignal('BTC/USDC', 'buy', 0.5, 0.7, 'intraday')]

from src.iceburg.trading.backtest.engine import BacktestEngine
engine = BacktestEngine(config, ohlcv)
result = engine.run(gen_signals)
print(result['metrics'])
```


