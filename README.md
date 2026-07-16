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
