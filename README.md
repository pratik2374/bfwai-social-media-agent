# 🚀 Build Fast with AI — Content Engine

> An AI-powered content generation engine and launchpad data pipeline for **Build Fast with AI** — producing app prompts, test cases, cookbooks, tweets, technical blogs, code snippets, and application UIs at scale.

## 🎯 What This Is

This is a **Claude-powered autonomous engine** specifically built for the "Build Fast with AI" DevRel and content teams. Feed it a content plan (via CSV or markdown), and it autonomously generates highly detailed, production-ready developer resources across **multiple formats** — all adhering to a consistent brand voice focused on speed, native SDKs (OpenRouter, Cerebras), and "vibe coding" with Cursor/v0.

The engine also ships with a **React Dashboard** backed by **MongoDB**, giving you an immediate UI to review, download, and copy all generated content directly.

## 📁 Project Structure

```
buildfast-content-engine/
├── launch-agent.md                    # Agent runner for individual models
├── weekly-plan-agent.md               # Agent runner for weekly plans via CSV input
├── DEVRAL-SKILL.md                    # Core instructions for standalone model launches
├── README.md                          # This file
├── weekly-plan-agents/
│   ├── WEEKLY-PLAN-SKILL.md           # Core instructions for weekly CSV plans
│   ├── plans/                         # Generated markdown plans (from CSV)
│   └── topics/                        # Weekly trending topics
├── templates/
│   ├── app-gen-template.md            # App Prompt and Test Case generator
│   ├── cookbook-template.md           # Jupyter notebook cookbooks
│   ├── tweet-thread-template.md       # X/Twitter threads
│   ├── technical-blog-template.md     # Deep-dive technical blogs
│   ├── code-snippet-template.md       # Multi-language code snippets
│   ├── coding-blog-template.md        # Tutorial-style coding blogs
│   ├── framework-release-template.md  # Framework release docs and migration guides
│   └── industry-news-template.md      # Data-driven industry news reports
├── dashboard/                         # React Frontend & Node/MongoDB backend
│   ├── src/                           # Visual content explorer & copy/download utilities
│   ├── server.js                      # API endpoints mapping output data
│   └── scripts/
│       └── csvToMongo.js              # ETL script to migrate output CSVs to MongoDB
└── output/
    └── week-X/                        # Generated output assets
```

## 🛠 Content Types

| # | Type | Output Format | Platform Focus |
|---|------|---------------|----------------|
| 1 | **App Prompts & Tests** | `.md` / strings | Cursor, Windsurf, v0 |
| 2 | **Cookbooks** | `.ipynb` | GitHub (`gen-ai-experiments`) |
| 3 | **Single Tweets** | `.md` | X/Twitter |
| 4 | **Tweet Threads** | `.md` | X/Twitter |
| 5 | **Technical Blogs** | `.md` | Blog, Medium |
| 6 | **Code Snippets** | `.md` + `.html` | Docs, GitHub, Social |
| 7 | **Coding Blogs** | `.md` | Tutorials |
| 8 | **Framework Docs**| `.md` | Docs, Blog |
| 9 | **Industry News** | `.md` | Blog, X/Twitter |

## 🚀 How to Use the Generative Pipeline

### 1. The Weekly Plan Workflow (CSV Input)
Drop a content plan CSV file into the `input/` folder (e.g., `input/plan.csv`). This file should contain raw requests like "making an app video demo using codex vibe coding".

Then, prompt your AI agent (like AntiGravity or Cursor) using the shortcut trigger:
```text
@weekly-plan-agent.md run the week 1 plan from the input CSV
```
The agent will:
1. Parse the CSV and generate a structured `weekly-plan-agents/plans/week-1.md`.
2. Systematically iterate through the plan to generate all content files using the exact templates in `templates/`.
3. Append all generated metadata into `output/week-1/week-1-content.csv`.

### 2. The Research, Event & Launch Workflow
To trigger quick research on a topic, feature update, or a new model launch:
```text
@launch-agent.md Agno released a new update in library of skills
OR
@launch-agent.md Research about agentic frameworks
```
The agent will:
1. Crawl the web for information.
2. Produce precisely **2-3 single tweets**, **1 tweet thread**, and **1 technical blog** (or more if it's a major model launch).
3. Append all outputs to the CSV database ensuring the `tweet` and `thread` types are distinguished.

### 3. Reviewing in the Dashboard
Once content is generated:

```bash
cd dashboard
node scripts/csvToMongo.js   # 1. Ingest generated CSV data into MongoDB
npm run dev                  # 2. Start the Vite React Dashboard
node server.js               # 3. Start the Backend API
```
Navigate to `http://localhost:3000` to view, download (.ipynb), and copy the generated content directly to your clipboard.

## 🔑 Core Differentiators
- **Vibe Coding Ready:** Generates exact System Prompts and interactive Test Cases for video demos.
- **Native SDKs:** Code examples prioritize OpenRouter and Cerebras APIs over heavy wrappers.
- **MongoDB Enabled:** Completely decoupled presentation layer allowing complex content distribution.
