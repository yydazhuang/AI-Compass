# AI Compass

Explore the history of artificial intelligence through **120 milestones**, **210 connections** and **161 sources**, from early neural networks to coding agents. Follow a learning path, trace a technique back to its foundations or compare approaches to the same problem.

[**Download the interactive timeline**](https://github.com/yydazhuang/AI-Compass/raw/refs/heads/main/index.html) · [Study guide](docs/learning-guide.md) · [Full-size timeline](docs/timeline.png) · [Example comparison](docs/node-comparison.md)

![Three paths from Transformer to SWE-agent, with shared milestones, forks and merges](docs/preview.png)

## Getting started

1. Download [index.html](index.html) with GitHub’s **Download raw file** button, then open the saved file in a browser. The graph, study notes, quizzes and exports work offline. Opening original sources requires internet access.
2. The app starts in **English**. Use the globe menu in the header to switch to **Simplified Chinese**. Your browser remembers the language, bookmarks, study progress and comparison list when local storage is available.
3. Hover over a node for a preview. Click to trace its connections and click again for details, a self-check and source links. On a phone, tap the nodes and swipe across the timeline.

Use **Learning paths** for eight guided sequences with exercises. Open **Library** to filter by field, era or source type. Search accepts English and Chinese topic names in either language.

## Follow a question

**How did a language model become a tool for fixing bugs?** Open **Paths**, choose **Transformer** as the start and **SWE-agent** as the end. The default example offers three perspectives.

| Path | What to look for | Reading |
| --- | --- | --- |
| GPT → GPT-2 → GPT-3 → CoT → ReAct | How intermediate steps, actions and observations guide a repair | [Step-by-step notes](docs/transformer-to-swe-agent.md) |
| BERT → RAG → ReAct | How retrieval provides evidence and an agent decides when to use it | [Merged paths](docs/path-comparison.svg) |
| GPT-3 → HumanEval → SWE-bench | How tests move from isolated functions to real repositories | [Path comparison](docs/path-comparison.md) |

Hover over a colored line to trace one path, or over a shared node to see every path through it. Select **Fork** or **Merge** to examine methods, strengths, limitations, applications and sources side by side.

| Explore | Try this | Example |
| --- | --- | --- |
| Neighbors | Inspect the reason for each incoming or outgoing connection. | [ReAct notes](docs/learning-guide.md#n-react) |
| Lineage | Focus on ReAct, select **Technical links only** and set earlier depth to 5 and later depth to 1. | [Technical lineage](docs/react-lineage.svg) · [All links](docs/react-all.svg) |
| Paths | Compare two to six routes, or choose **Single path** to read each contribution in order. | [Path diagram](docs/transformer-to-swe-agent.svg) · [Branch comparison](docs/branches.png) |
| Compare | Turn on **Select nodes** and pick CoT, RAG, ReAct and SWE-agent, or load the example from **Compare**. | [Screenshot](docs/node-comparison.png) · [Study sheet](docs/node-comparison.svg) |

Export diagrams as SVG and study notes as Markdown in the active language. Press `/` to search, the arrow keys to move between open milestones and `Esc` to close a dialog.

## Reading the evidence

- **Solid arrows** point from earlier work to a later use or extension. **Dashed arrows** show an evaluation or a comparison worth studying. A dashed connection alone does not establish technical inheritance.
- The timeline uses equal-width eras. Events appear in chronological order within each field. Use the printed dates to measure elapsed time.
- The collection covers public work through **December 29, 2026**. Dates refer to events, releases or first public papers. Some entries have only a year. Follow the original sources for experimental conditions, especially for preprints and vendor results.
- External papers, tutorials and blogs remain in their original languages. The English library labels Chinese-language tutorials. Bookmarks and progress are local to the browser and may be unavailable after moving the file or clearing browser data.

## Build and test

The standalone HTML needs no package installation. To rebuild after editing the sources, use Node.js (tested with Node 24).

```sh
node build.mjs
npm test
```

The build generates `index.html`, the study guide and the Markdown and SVG examples in `docs/`. Tests cover language parity, graph depth, directed paths, merged routes, junctions and pairwise comparisons. To refresh the PNGs, install Playwright locally, ensure Chrome is available and run `npm run poster` and `npm run previews`.

For a specific starting view, append `?lang=en#route=tr&to=sweagent` or `?lang=zh-CN#multi=react&pre=5&post=1&direct=1` to the URL of your local or hosted copy. An explicit language in the URL takes precedence over the saved choice.

## Maintaining the collection

| Source | Contents |
| --- | --- |
| `src/01-foundations.txt` through `src/04-frontier.txt` | Milestone IDs, dates via references, Chinese notes, questions and related reading |
| `src/sources.txt` | Bibliography, source types and original URLs |
| `src/relations.txt`, `src/steps.txt` and `src/tradeoffs.txt` | Directed links, contributions, trade-offs and use cases |
| `src/guide.mjs` | Fields, eras, learning paths and search aliases |
| `src/en/` | English milestones, relationship explanations, branch comparisons, guide and interface labels |
| `src/localize.mjs` and `src/publish.mjs` | Bilingual build and English study materials |
| `src/page.html`, styles and graph modules | Layout, interaction, algorithms and exports |

Keep milestone IDs stable across languages. For each addition, provide a primary source, a problem, a contribution, a self-check, trade-offs and at least one supported connection. The build checks references, translations, duplicate edges, chronology and connectivity. Linked works remain with their respective authors or publishers.
