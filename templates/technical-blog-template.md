# Technical Blog Template

Use this structure when generating deep-dive technical blog posts for Build Fast with AI.

---

## File Structure

```markdown
# [Title]

## TL;DR

[3-4 sentence summary of the Gen AI application/agent and the problem it solves]

## The Problem

[Why this matters for builders and AI engineers — 2-3 paragraphs]

## How [App/Agent/Concept] Works

[Technical explanation of the Generative AI architecture, models used, and workflows — 3-5 paragraphs]

## Architecture

[Mermaid diagram or described diagram of the AI Application]

## Implementation

[Step-by-step code walkthrough of the Gen AI experiment — the bulk of the article]

## Model Comparison / Benchmarks

[Performance data, open-source vs closed-source, cost comparisons, before/after metrics]

## Best Practices

[Production-ready Gen AI patterns and recommendations]

## Conclusion

[Summary + next steps + CTA]

---

## Metadata

- **Title**: [SEO-optimized title]
- **Description**: [150 chars for meta description]
- **Tags**: [3-5 relevant tags]
- **Estimated read time**: [X] minutes
```

---

## Section Guidelines

### TL;DR
- 3-4 sentences max
- State the problem, the core AI components (e.g., Langchain, CrewAI, Cerebras), and the key result
- Should work as a standalone summary

### The Problem
- Start with a relatable scenario in modern AI development
- Use specific details where possible
- Connect to broader industry challenges

### How It Works
- Progressive explanation: concept → mechanism → implementation
- Mention specific models (OpenRouter, Cerebras API) or SDKs used.
- Include architecture diagrams (mermaid or described)

### Architecture Diagram Pattern
```markdown
```mermaid
graph LR
    A[User Input] --> B[React Frontend]
    B --> C[Node.js / Python Backend]
    C --> D[LangChain / CrewAI]
    D --> E[Cerebras / OpenRouter / Native SDK]
    D --> F[Vector DB (Pinecone/Chroma)]
```
```

### Implementation
- Complete, runnable code examples
- Highlight pieces from the `gen-ai-experiments` repository
- Show setup → basic usage → advanced usage progression
- Always provide clear comments

### Benchmark / Model Comp
- Include real numbers where available (e.g., token generation speed on Cerebras vs others)
- Use tables for comparisons

### Best Practices
- Numbered list of 5-7 recommendations around building fast with AI.

---

## Sample Blog Opening

```markdown
# Building a Multi-Agent Researcher with CrewAI and OpenRouter

## TL;DR

Building reliable multi-agent systems is hard when models hallucinate or lose context. This guide shows you how to leverage CrewAI with fast inference via OpenRouter to create a research team of agents that can scrape the web, summarize findings, and draft reports autonomously.

## The Problem

As developers move beyond simple chatbots into autonomous agents, latency and orchestration become massive bottlenecks. Waiting 30 seconds for an agent to "think" kills the user experience and slows down testing.
```

---

## Code Example Pattern

Always follow this structure in implementation sections:

```markdown
### Step 1: Basic Setup

First, install the necessary Gen AI packages:

```python
!pip install langchain crewai openai
```

### Step 2: Configure the Model via OpenRouter

Now initialize your LLM. We recommend using OpenRouter for easy model switching:

```python
import os
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY"),
    model="meta-llama/llama-3-70b-instruct"
)
```
```

---

## CTA Section Pattern

```markdown
## Next Steps

- **Try the Code**: Check out the full source code in our [gen-ai-experiments GitHub repo](https://github.com/BuildFastWithAI/gen-ai-experiments)
- **Join the Community**: [discord.gg/buildfastwithai](https://discord.gg/buildfastwithai)
- **Learn to Build**: Join our upcoming GenAI Launchpad at [buildfastwithai.com](https://www.buildfastwithai.com/)

---

*Follow [@shubh_ent](https://x.com/shubh_ent) for more daily AI app tutorials and templates.*
```

---

## File Naming

Format: `{app-type}-{short-title}-blog.md`

Examples:
- `agent-multi-agent-researcher-blog.md`
- `rag-advanced-document-qa-blog.md`
- `ui-generative-dashboard-blog.md`
