### Well hello there!

This repository is meant to provide an example for *forking* a repository on GitHub.

Creating a *fork* is producing a personal copy of someone else's project. Forks act as a sort of bridge between the original repository and your personal copy. You can submit *Pull Requests* to help make other people's projects better by offering your changes up to the original project. Forking is at the core of social coding at GitHub.

After forking this repository, you can make some changes to the project, and submit [a Pull Request](https://github.com/octocat/Spoon-Knife/pulls) as practice.

For some more information on how to fork a repository, [check out our guide, "Forking Projects""](http://guides.github.com/overviews/forking/). Thanks! :sparkling_heart:

## Firecrawl

This repo also includes a small script for scraping a URL with [Firecrawl](https://firecrawl.dev).

```bash
npm install
FIRECRAWL_API_KEY=your-api-key npm run scrape -- https://example.com
```

The scraped page's Markdown content is printed to stdout.

## Autoresearch (AutoRA)

This repo also includes a quickstart script for [AutoRA](https://github.com/AutoResearch/autora) (the Automated Research Assistant, aka "Autoresearch"), which cycles an experimentalist, an experiment runner, and a theorist to automatically discover the equation behind a dataset.

```bash
pip install -r autora/requirements.txt
python autora/quickstart.py
```

The script seeds AutoRA's built-in Weber-Fechner law synthetic experiment and prints the models AutoRA discovers over 5 cycles. (AutoRA's own quickstart references a `sin(x)` equation experiment module that has been removed from the current `autora`/`autora-synthetic` releases, so this uses one of the synthetic experiments that's actually shipped.)

## Autoresearch skill (Claude Code)

`.claude/skills/autoresearch/` vendors the `autoresearch` skill from [orchestra-research/AI-research-SKILLs](https://github.com/orchestra-research/AI-research-SKILLs) (MIT licensed, see the `LICENSE` file in that folder). It's a project-scoped skill: any Claude Code session opened in this repo can run `/autoresearch` (or Claude will pick it up automatically for research-planning tasks) to orchestrate an autonomous, two-loop research project — bootstrap literature/hypotheses, run fast "inner loop" experiments, periodically step back in an "outer loop" to synthesize findings, and eventually write up results.

It expects a research workspace (`research-state.yaml`, `research-log.md`, `findings.md`, `experiments/`, etc. — see `templates/`) and routes to domain-specific skills (model training, evaluation, interpretability, ...) that aren't included here — this repo only vendors the orchestration skill itself, not the other 97 skills in the upstream library. To pull in more of them, run `npx @orchestra-research/ai-research-skills`.

## Trading skills (Claude Code)

Three more project-scoped skills live under `.claude/skills/` for trading workflows:

- **`trading-research`** — structured market analysis: fetch price data (`yfinance`/`ccxt`), compute technical indicators (SMA/EMA, RSI, MACD, Bollinger, ATR), and produce an analysis report with charts. Analysis only — no buy/sell recommendations.
- **`backtesting`** — implement and honestly evaluate trading strategies on historical data: no look-ahead, fees/slippage included, in-sample vs. out-of-sample reported separately, metrics benchmarked against buy-and-hold.
- **`live-trading`** — broker/exchange connectivity (Alpaca, ccxt exchanges). Defaults to paper/testnet; live orders require explicit per-order confirmation, API keys come from environment variables only, and automated loops require user-defined position/loss caps.

None of this is financial advice; the `live-trading` skill in particular moves real money when pointed at a live account — read its safety rules before use.
