# JAVANA Trader — MT5 demo prototype

A personal MetaTrader 5 prototype for Forex and broker-provided crypto CFDs. It reads quotes/candles from the MT5 terminal, calculates EMA/RSI/MACD/ATR signals, applies risk checks, and can optionally submit orders only to an MT5 demo account.

## Safety defaults

- ENABLE_DEMO_ORDERS=false: default is paper/signal mode; no orders are sent.
- ENABLE_DEMO_ORDERS=true still requires the connected MT5 account to report trade_mode == 0 (demo). Real/contest accounts are rejected.
- There is no live-account mode and no withdrawal/API-key handling.
- Start with a broker's demo terminal and verify symbol names, contract specifications, spreads, and market hours. Crypto CFDs are only available if your broker offers them in MT5.

## Requirements

- Windows desktop or VPS with MetaTrader 5 installed and logged into a demo account.
- Python 3.10+ (64-bit recommended).
- Python package dependencies in requirements.txt.

## Setup

1. Copy config.example.json to config.json.
2. Edit symbols to match the exact names shown in Market Watch (brokers often use suffixes such as .a or m).
3. Install packages: python -m pip install -r requirements.txt.
4. Open MT5, log into a demo account, enable Algo Trading if you later choose demo order execution.
5. Run: python bot.py --config config.json.

Keep ENABLE_DEMO_ORDERS=false for the first tests. Check the terminal, logs, signal quality, and broker contract details before enabling demo orders.

## Strategy (prototype, not a profit promise)

- Trend filter: EMA 20 / EMA 50.
- Momentum confirmation: RSI and MACD histogram.
- Stop distance: 1.5 × ATR(14); target: 2 × risk.
- Position size: estimated from configured risk percentage and MT5's profit calculator.
- Guards: demo-account-only execution, one position per symbol, maximum open positions, spread ceiling, and session equity-loss limit.

The prototype evaluates the last completed candle on the configured timeframe. It does not guarantee fills, prevent slippage/gaps, or replace monitoring. Test over a long demo period and use conservative risk settings.

## Current limitations

This is a local Python process, not a hosted always-on service or a finished GUI. It does not yet include historical backtesting, portfolio correlation controls, news filters, walk-forward validation, or a web dashboard. Keep the computer/VPS and MT5 terminal running for continuous operation.

## Configuration

See config.example.json. Do not commit account passwords, tokens, or personal credentials.
