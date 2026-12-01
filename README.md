# Shorthand for AI

*AI gets your shorthand.*

Shorthand for AI is a retro field guide to abbreviations used in AI prompting, coding agents, and tool setup. Browse definitions and examples, try reusable prompt recipes, or combine terms in the prompt builder.

![Shorthand for AI homepage with the retro terminal illustration and glossary search](docs/shorthand-for-ai.jpg)

The **Skills** filter covers workflows from [pstack](https://github.com/cursor/plugins/blob/main/pstack/README.md), [gstack](https://github.com/garrytan/gstack), [Matt Pocock](https://github.com/mattpocock/skills), [Superpowers](https://github.com/obra/superpowers), and [Vercel](https://github.com/vercel-labs/skills). Each card links to the original skill and includes a plain-language prompt you can copy. Follow the collection’s setup instructions to run an installed skill in your agent.

## Run locally

Open `dist/index.html` in your browser. For a local HTTP server, run this command from the repository root and open `http://localhost:8000`.

```sh
python3 -m http.server 8000 --directory dist
```

## Deploy

Publish `dist/` as the web root on a static host. The site uses HTML, CSS, and JavaScript and requires no dependency installation or build step.
