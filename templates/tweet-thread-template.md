# SKILL: Viral Tweet Thread Generator

## Trigger
Use this skill when a user asks to:
- Write a tweet thread
- Explain a complex topic or news item on X/Twitter
- Summarize research over multiple posts
- Tell a "How I Built It" story
- Provide a step-by-step tutorial on X

---

## Step 1: Gather Context

Before generating the thread, identify:

1. **Topic / Idea** — What is the thread about? (e.g., tool update, research, tutorial, listical)
2. **Output Type** — Generate ONE single cohesive thread consisting of 4-8 connected tweets.
3. **Format** — "Step-by-step tutorial", "Listicle of features", "Deep dive analysis", or "Before/After journey".
4. **Tone** — Technical & Expert / Educational / Relatable.

---

## Step 2: Web Search (When Needed)

Use web search when the topic involves:
- A recently released AI tool update (e.g., "Agno released new skills")
- A newly published paper or framework
- Current benchmarks or metrics

Search query examples:
- `"[tool name] latest update 2026 features"`
- `"[Topic] expert analysis build fast with AI"`

Extract specific numbers, features, and quotes to make the thread authoritative.

---

## Step 3: Thread Structure

A viral thread MUST follow this exact structure:

1. **Tweet 1 (The Hook):** State the problem, the big news, or the result. Make it impossible to scroll past. NO "A thread 🧵" at the end of the first line. End with "Here is how..." or "Let's dive in ↓".
2. **Tweet 2 (The Setup / Problem):** Why does this matter? What was the old way?
3. **Tweets 3-6 (The Meat):** Step-by-step breakdown. Use one idea per tweet. If code is involved, use the Code Snippet Guidelines below.
4. **Tweet 7 (The Impact):** What is the result? Time saved? Performance gained?
5. **Tweet 8 (The CTA):** "Follow @BuildFastWithAI for more tutorials." "Check out the full code in our gen-ai-experiments repo." Link to the relevant docs.

### Universal Rules
- **Short sentences.** Punchy. One idea per line. Aggressive line breaks.
- **No fluff.** Every word earns its place.
- **Number your tweets implicitly or explicitly** (e.g., "1/8", "2/8") if it helps flow, but it's optional if the flow is natural.
- **Max 1-2 hashtags in the final tweet only.**

---

## Step 4: Code Snippet Guidelines (For Threads)

If the thread is a tutorial or highlights a technical feature, include exactly ONE code snippet formatted for a screenshot in the middle of the thread.

**Rules:**
- **5–12 lines** — fits in a clean screenshot
- **Self-contained** — makes sense without extra context
- **No long lines** — proper indentation, readable at a glance

**Template:**
```python
from [library] import [Client]

client = [Client](api_key="[key]")

# The new capability
response = client.[method](
    model="[model]",
    tools=["[new_tool]"]
)
```

---

## Step 5: Output Format

Save the output as a `.md` file.

```markdown
# [Topic Title] - Tweet Thread

**Tweet 1:**
[Line 1: Hook]
[Line 2: Context]
[Line 3: Transition ↓]

---

**Tweet 2:**
[Content]

---

**Tweet 3:**
[Content]
[Code Snippet if applicable]

---

**Tweet X (Conclusion):**
[Summary of why this matters]

---

**Tweet Y (CTA):**
[Link to repo/website]
Follow @BuildFastWithAI for more daily AI tutorials.
#GenAI #BuildFastWithAI

---

**WHY THIS WILL WORK:**
[1-2 sentences explaining the psychology of the hook and the value provided]
```
