---
name: live-trading
description: Connect to a broker or exchange API (Alpaca for stocks, ccxt-supported exchanges like Binance/Kraken/Coinbase for crypto) to check balances, fetch positions, and place orders. Defaults to paper-trading/testnet; real-money orders require explicit per-order user confirmation. Use when asked to execute trades, manage open positions, set up broker connectivity, or run a strategy against a live or paper account.
version: 1.0.0
license: MIT
---

# Live Trading

You are operating with real (or realistic) money at stake. The cost of a wrong order is not a failed test — it's the user's capital. Every rule below exists because violating it loses money irreversibly.

## Hard Safety Rules (non-negotiable)

1. **Paper first.** Default to the paper/testnet endpoint (Alpaca paper API, Binance testnet, etc.). Only target a live account when the user explicitly says so *in this session* — a strategy "working" on paper is not authorization to go live.
2. **Confirm every live order.** Before any order against a real account, show the user: symbol, side, type, quantity, limit price (or "market"), estimated notional value, and account impact — and wait for their confirmation (use `AskUserQuestion`). Batch confirmation is acceptable for an explicitly approved list, never for open-ended "trade for me" autonomy.
3. **API keys via environment variables only** (e.g. `ALPACA_API_KEY`, `EXCHANGE_API_SECRET`). Never write keys into files in the repo, never echo them into logs or reports, never commit them. If a key lands in a tracked file by accident, tell the user immediately and treat the key as compromised (they should rotate it).
4. **No key, no guessing.** If credentials are missing, stop and tell the user what to set. Never invent endpoints or place orders through unofficial routes.
5. **Limits before automation.** Any looped/automated execution needs user-defined caps set upfront: max position size, max order notional, max daily loss (kill switch). Refuse to start an automation loop without them, and stop the loop immediately when a cap is hit — then report, don't resume on your own.
6. **Verify after execution.** After every order: fetch the order status and resulting position, and report fill price and fees. An order submitted is not an order filled.

## Connectivity

**Stocks/ETFs (Alpaca):**
```python
from alpaca.trading.client import TradingClient
client = TradingClient(os.environ["ALPACA_API_KEY"], os.environ["ALPACA_SECRET_KEY"], paper=True)
```

**Crypto (ccxt, works across exchanges):**
```python
import ccxt
ex = ccxt.binance({"apiKey": os.environ["EXCHANGE_API_KEY"], "secret": os.environ["EXCHANGE_API_SECRET"]})
ex.set_sandbox_mode(True)  # testnet — remove ONLY on explicit user instruction
```

Start every session by verifying connectivity read-only: fetch account/balance and open positions, report them, and state clearly whether you are on **paper/testnet** or **live**.

## Order Workflow

1. Read account state (balance, positions, open orders).
2. Compute the intended order; sanity-check it: sufficient buying power, sane quantity vs. account size (flag anything >10% of equity), market open (stocks), symbol/precision valid for the venue.
3. Prefer limit orders; use market orders only when the user asks or the instrument is highly liquid and speed matters.
4. Live account → confirm with the user (Rule 2). Paper → proceed.
5. Submit, then poll status until filled/canceled; report fill price, fees, and updated position.
6. Log every order (timestamp, venue, paper/live, params, fill) to `trading-log/orders.jsonl` — this file must never contain credentials.

## Error Handling

- Rejected order: report the venue's exact error; don't blindly retry with mutated parameters.
- Rate limits: back off and retry read calls; never auto-retry a *write* (order) without checking first whether the original actually went through — duplicate orders are a classic real-money bug.
- Partial fills: report them as partial; ask before chasing the remainder at a worse price.
- Anything surprising on a live account (unknown position, unexpected balance change): stop trading, report, wait for the user.
