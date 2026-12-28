# Nexus Search

![Node.js](https://img.shields.io/badge/node.js-18%2B-5FA04E)
![Express](https://img.shields.io/badge/express-5-404040)
![JavaScript](https://img.shields.io/badge/javascript-frontend-F7DF1E)
![Python](https://img.shields.io/badge/python-3.10%2B-3776AB)
![Search](https://img.shields.io/badge/search-SearXNG%20%2B%20DDGS-3050FF)
![Docker](https://img.shields.io/badge/docker-ready-2496ED)
![Tests](https://img.shields.io/badge/tests-Jest-C21325)

Nexus is a metasearch app that combines results from several search sources into a tabbed view.

![Nexus results for "alan turing", with tabs for web, docs, code, academic and Wikipedia](docs/nexus-results.png)

**Live:** [vishnugandarapu.in/nexus](https://www.vishnugandarapu.in/nexus/) (the search server is on free hosting, so the first search can be slow)

## Run locally

Install Node.js 18+ and Python 3.10+.

```bash
npm ci
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
node backend/server.js
```

Open http://localhost:8000. Run `npm test` for the unit tests.

For image search and additional web results, start SearXNG with `cd backend && docker compose up -d`, then run Nexus from the repository root with `SEARXNG_URL=http://localhost:8080 node backend/server.js`. The SearXNG image and its upstream services have their own terms.

## How it works

The Node server serves the browser interface and queries sources in parallel. It combines and ranks results using text relevance and source rankings. A Python worker provides DuckDuckGo results. The OSINT tab can look up a single username or domain across external services.

## Known limits

- Results depend on upstream availability and rate limits. Reddit may block requests.
- Direct Google search is disabled by default. Google disallows automated access to `/search` in its robots file. Enable `GOOGLE_SEARCH_PERMISSION_CONFIRMED=1` only with explicit permission from Google.
- SearXNG results require a configured instance. OSINT username matches can include false positives.
- Search requests are sent to external providers. Do not enter private information.
- The live integration tests require network access and a configured SearXNG instance. Some upstreams may still fail.

## Licence

[MIT](LICENSE). The bundled Sherlock site database has its own MIT notice in `backend/util/SHERLOCK-LICENSE.txt`.
