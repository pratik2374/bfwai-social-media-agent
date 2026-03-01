# Build Fast with AI — SEO-Optimized Coding Blog Template

> **How this template works:**  
> Before writing, the agent MUST complete the **Pre-Writing SEO Research Checklist** below.  
> Every section marked `[SEO AGENT ACTION]` requires a live web search before writing.  
> Follow the writing guidelines to produce a blog that ranks on Google *and* gets cited by AI search engines.

---

## 🔍 Pre-Writing SEO Research Checklist

### STEP R1 — Find the Primary Keyword
```
[SEO AGENT ACTION]
1. Search: "{blog topic} site:stackoverflow.com OR site:github.com OR site:reddit.com/r/MachineLearning"
2. Search: "{blog topic} tutorial 2025"
3. Search: "{blog topic} Build Fast with AI"
```

**Primary Keyword Format:** `[action verb] + [specific AI technology/SDK] + [app type]`

Examples:
- `build RAG application langchain python`
- `how to use cerebras API python`
- `openrouter model switching tutorial`
- `crewai multi agent system example`
- `fine tuning llama 3 tutorial`

---

### STEP R2 — Semantic / LSI Keyword Cluster
Weave these clusters into every blog:

| Cluster | Keywords to Include Naturally |
|---------|-------------------------------|
| **AI Agents** | autonomous agents, CrewAI, LangGraph, agentic workflows, multi-agent |
| **Fast Inference** | Cerebras, Groq, low latency LLM, tokens per second |
| **Model Routing** | OpenRouter, model comparison, native SDK, API wrapper |
| **RAG** | vector database, chunking, embeddings, Pinecone, ChromaDB |
| **GenAI UI/UX** | Vercel v0, rapid prototyping, AI generated UI, React |

---

## 📄 Blog File Structure

```markdown
---
title: "[Primary Keyword Phrase]: A Step-by-Step Guide"
description: "[150–160 char meta description including primary keyword + outcome]"
tags: [tag1, tag2, tag3, tag4]
author: [Author Name]
date: YYYY-MM-DD
canonical: https://buildfastwithai.com/blog/[slug]
---

# [Title]

## What We're Building
[Screenshot or description of the end result, linking to `gen-ai-experiments`]

## Why This Matters
[The AI problem this solves — include primary keyword in first sentence]

## Prerequisites
[What you need before starting]

## Step 1: [Setup/Install]
[Code + explanation]

## Step 2: [Core Feature]
[Code + explanation]

## Step N: [Build progressively]
[Code + explanation]

## Complete Code
[Full working code block]

## What's Next
[Extensions and improvements + CTA]

---

## Metadata
- **Title**: [Title]
- **Primary Keyword**: [keyword]
- **Tags**: [tags]
- **Read time**: [X] minutes
```

---

## ✍️ Writing Guidelines

### Introduction (First 100–150 Words)
1. **Open with the problem**
2. **Use primary keyword in sentence 1 or 2**
3. **State what the reader will build** (concrete AI app deliverable)

**Good intro:** *"Building AI applications used to take weeks, but with modern frameworks, you can deploy a full stack RAG app in hours. In this guide, we'll build a fast semantic search tool using LangChain and Cerebras for ultra-low latency inference."*

### Code Block Strategy
Every code block must:
1. **Have a language tag**
2. **Be copy-paste runnable**
3. **Show expected terminal output** 

```python
import os
from openai import OpenAI

# Initialize Native SDK with OpenRouter or Cerebras
client = OpenAI(
    base_url="https://api.cerebras.ai/v1",
    api_key=os.getenv("CEREBRAS_API_KEY")
)

response = client.chat.completions.create(
    model="llama3-8b-8192",
    messages=[{"role": "user", "content": "Write a short poem about AI."}]
)

print(response.choices[0].message.content)
```

### Tone & Voice
- Conversational, like pair programming.
- Action-oriented: "Let's build..."
- Emphasize speed and building fast.

### Internal Linking Strategy
**Always link to:**
1. Relevant files in the `gen-ai-experiments` repo.
2. Build Fast with AI courses or community.

---

## 🗃️ File Naming Convention

Format: `{app-type}-{specific-action}-{language}-tutorial.md`

Examples:
- `rag-document-qa-python-tutorial.md`
- `agents-crewai-researcher-python-tutorial.md`
- `ui-vercel-v0-react-tutorial.md`