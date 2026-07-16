---
name: backtesting
description: Develop and backtest trading strategies on historical data with Python. Covers strategy implementation (signal generation, position sizing), realistic execution assumptions (fees, slippage, no look-ahead), performance metrics (CAGR, Sharpe, Sortino, max drawdown, win rate, exposure), walk-forward/out-of-sample validation, and result reports with equity-curve charts. Use when asked to test, evaluate, or compare a trading strategy or trading rule on past data.
version: 1.0.0
license: MIT
---

# Backtesting

Implement the strategy exactly as specified, test it honestly, and report results that would survive scrutiny. A backtest that flatters the strategy through subtle bugs is worse than no backtest.

## Workflow

1. **Pin down the strategy rules** before writing code: entry condition, exit condition, position sizing, universe, timeframe, and costs. If the user's description is ambiguous on any of these, ask — a wrong guess invalidates the whole run.

2. **Get data** (same sources as the `trading-research` skill: `yfinance`, `ccxt`). Use adjusted prices for stocks. Reserve a holdout segment (e.g. the most recent 20–30%) *before* tuning anything.

3. **Implement** — vectorized pandas is enough for most bar-based strategies:

   ```python
   # signal computed on bar t must only use data up to t
   signal = (sma_fast > sma_slow).astype(int)        # 1 = long, 0 = flat
   position = signal.shift(1).fillna(0)              # act on NEXT bar: no look-ahead
   rets = close.pct_change().fillna(0)
   costs = position.diff().abs().fillna(0) * fee_rate  # pay fees on turnover
   strat_rets = position * rets - costs
   equity = (1 + strat_rets).cumprod()
   ```

   For event-driven or portfolio-level strategies, `vectorbt` or `backtrader` are fine — but prefer the transparent hand-rolled version when it fits.

4. **Guard against the classic sins** — check each explicitly:
   - **Look-ahead bias**: signals must be shifted before use (see above). Grep for any un-shifted signal use.
   - **Survivorship bias**: note it whenever the universe is "current index members".
   - **Costs**: always include fees; add slippage (e.g. 5–10 bps per trade) for anything that trades often.
   - **Overfitting**: if parameters were tuned, report holdout results separately and label in-sample numbers as such. Never tune on the holdout.

5. **Metrics** — report at minimum, always against a buy-and-hold benchmark of the same asset/period:
   CAGR, annualized vol, Sharpe (state the risk-free assumption), Sortino, max drawdown (depth and duration), number of trades, win rate, average win/loss, time in market.

6. **Report**: markdown + equity-curve chart (strategy vs benchmark, log scale, drawdown subplot). State the exact rule set, data range, cost assumptions, and the in-sample/out-of-sample split. Close with the honest verdict — including "no edge after costs" when that's what the data says. Add: *"Past performance does not indicate future results."*

## Rules

- Reproducibility: keep the runnable script (e.g. under `backtests/`), seed any randomness, print the data range and parameters in the output.
- One strategy per run; comparing variants means running each through the identical pipeline.
- Negative results are results — report them plainly, don't keep mutating parameters until something looks good (that's overfitting with extra steps).
- Never chain into live trading automatically. Handing a strategy to the `live-trading` skill requires an explicit user request.
