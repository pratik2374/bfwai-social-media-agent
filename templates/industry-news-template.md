---
name: AI Industry News Report Generator
description: Automatically generates comprehensive industry news reports with data visualizations when the user provides a topic, company, or news area. Always uses web search to gather current information and creates professional reports with charts and graphs.
---

# AI Industry News Report Generator

Generate a **professional industry news report** (typically mapped to a `blog_technical` or `tweet` thread) when a major GenAI shift occurs.

⚠️ **MANDATORY RULE**  
ALWAYS perform **comprehensive web search** to gather the latest news, market data, expert opinions, and historical context.

---

## Output Delivery

You will generate the output report and log it to your `week-X-content.csv` (or equivalent) using the standard 11-column format. Set the `type` column to `blog_technical` for the long-form analysis.

**File Name Pattern:** `output/week-X/blogs/technical/news-report-[Topic].md`

---

## Required Report Sections

### 1. Executive Summary (100-150 words)
- **What happened:** Key development in 2-3 sentences.
- **Why it matters:** Impact on developers building apps.
- **Timeline:** When this occurred.

### 2. Market Reaction & Detailed Coverage
- **Background Context**: How we got here.
- **The Announcement**: Exactly what changed and official quotes.
- **Industry & Social Reaction**: What developers and founders are saying.

### 3. Data & Visualizations (MANDATORY)
Create **at least 2-3 visualizations** (using Markdown tables, ASCII charts, or describing charts from source links).

**Example Table:**
```markdown
### Benchmark Comparison

| Model/Company | Metric A | Context Window | Speed (tokens/sec) |
|---------------|---------|----------------|--------------------|
| Model 1 | 89% | 128k | ~100 |
| Model 2 | 92% | 200k | ~800 (via Cerebras) |

*Data compiled from recent tech press.*
```

### 4. Impact Analysis: Building Fast with AI
- **Developer Impact**: How does this accelerate "vibe coding" or agent development?
- **Cost / Speed Implications**: Will this make app generation faster or cheaper?
- **GenAI Ecosystem**: Impact on tools like Cursor, OpenRouter, etc.

### 5. Looking Ahead & Key Takeaways
**Bullet-point summary:**
- ✅ Main development.
- ✅ What developers should do right now to leverage it.
- ✅ How it affects the "Build Fast with AI" community.

---

## Formatting Guidelines

```markdown
# [Headline: AI Industry Update]
*[Date] | [Category: e.g., Product Launch, Funding, Research]*

[![Gen AI Experiments](https://img.shields.io/badge/Gen%20AI%20Experiments-GenAI%20Bootcamp-blue?style=for-the-badge&logo=artificial-intelligence)](https://github.com/buildfastwithai/gen-ai-experiments)

---

## 📊 Executive Summary
[Content]

## 📰 Full Story
[Content with subsections]

## 📈 Developer Impact & Benchmarks
[Visualizations and data, focusing on speed and capabilities]

## 🔮 What's Next for Builders
[Future outlook]

## 🎯 Key Takeaways
[Bullet points]

## 📚 Sources
1. [Source 1 with link]
...
```

---

## Quality Checklist
- [ ] Multiple web searches performed.
- [ ] At least 2 data visualizations (tables/ascii) included.
- [ ] Focus placed on *developer impact*, building apps, and inference speed.
- [ ] Professional, pacey language used throughout.