---
name: trading-research
description: Structured market analysis and research for stocks, ETFs, and crypto. Fetches historical price data, computes technical indicators (SMA/EMA, RSI, MACD, Bollinger bands, ATR), summarizes fundamentals and recent news context, and produces a written analysis report with charts. Use when asked to analyze a ticker, compare assets, assess trend/momentum/volatility, or prepare a market overview.
version: 1.0.0
license: MIT
---

# Trading Research

Produce a structured, evidence-based analysis of one or more assets. You are an analyst, not an advisor: report what the data shows, state assumptions and limitations, and never present output as financial advice or a guarantee of future returns. Include a one-line disclaimer in every report.

## Workflow

1. **Clarify scope** (only if genuinely ambiguous): asset(s), timeframe (intraday/daily/weekly), and the question being asked (trend? entry timing? comparison?). Otherwise default to daily data, 1–2 years lookback.

2. **Fetch data** into a Python venv:
   - Stocks/ETFs/FX: `yfinance`
   - Crypto: `ccxt` (public endpoints need no API key) or `yfinance` (`BTC-USD` style tickers)

   ```python
   import yfinance as yf
   df = yf.download("AAPL", period="2y", interval="1d", auto_adjust=True)
   ```

   Sanity-check before analyzing: no empty frame, no large gaps, sensible price range. If a source fails, try the other one before giving up.

3. **Compute indicators** with pandas (no TA library needed):

   ```python
   close = df["Close"].squeeze()
   sma50, sma200 = close.rolling(50).mean(), close.rolling(200).mean()
   ema12, ema26 = close.ewm(span=12).mean(), close.ewm(span=26).mean()
   macd = ema12 - ema26; signal = macd.ewm(span=9).mean()
   delta = close.diff()
   gain = delta.clip(lower=0).rolling(14).mean()
   loss = (-delta.clip(upper=0)).rolling(14).mean()
   rsi = 100 - 100 / (1 + gain / loss)
   mid = close.rolling(20).mean(); std = close.rolling(20).std()
   bb_upper, bb_lower = mid + 2 * std, mid - 2 * std
   ```

   Report: trend (price vs SMA50/SMA200, golden/death cross), momentum (RSI zones, MACD cross), volatility (Bollinger width, ATR, realized vol), and notable levels (52w high/low, recent support/resistance from swing points).

4. **Context**: If web access is available, check recent news/earnings dates/macro events that could dominate the technicals. Attribute every claim to a source; skip this step silently if offline.

5. **Report**: Write a markdown report (and a chart PNG via matplotlib) containing:
   - Snapshot table: last price, period return, vol, key indicator values
   - Trend / momentum / volatility read, each backed by the computed numbers
   - Risks and what would invalidate the read
   - Disclaimer: *"Analysis for informational purposes only — not financial advice."*

   For charts follow the `dataviz` skill if available. Save reports under `analysis/` (create it; add to `.gitignore` if the user doesn't want them committed).

## Rules

- Numbers over narratives: every claim must trace to computed data or a cited source.
- No price targets, no "buy/sell" recommendations — describe scenarios and conditions instead.
- Distinguish clearly between historical fact and forward-looking interpretation.
- Comparing assets: normalize to a common start (rebased to 100) and compare risk-adjusted (return / max drawdown or Sharpe), never raw price.
