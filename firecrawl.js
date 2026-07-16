import Firecrawl from "firecrawl";

const apiKey = process.env.FIRECRAWL_API_KEY;
if (!apiKey) {
  console.error("Missing FIRECRAWL_API_KEY environment variable.");
  process.exit(1);
}

const url = process.argv[2];
if (!url) {
  console.error("Usage: npm run scrape -- <url>");
  process.exit(1);
}

const firecrawl = new Firecrawl({ apiKey });

const result = await firecrawl.scrape(url, { formats: ["markdown"] });
console.log(result.markdown ?? result);
