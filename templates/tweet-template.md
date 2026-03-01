# SKILL: Viral Tweet Generator

## Trigger
Use this skill when a user asks to:
- Write a tweet, thread, or X post
- Generate viral social media content
- Create a tweet about a topic, tool, news, or idea
- Turn a content idea into a tweet
- Repurpose content as a tweet
- Save a tweet thread as a `.md` file

---

## Step 1: Gather Context

Before generating, identify:

1. **Topic / Content Idea** — What is the tweet about? (tool, news, insight, result, opinion, code demo)
2. **Output Type** — Generate 3-4 different, standalone tweets based on the code snippets. DO NOT generate a thread.
3. **Format** — Pick 3-4 different formats from the Format Menu below (one for each tweet).
4. **Tone** — Technical & Expert / Casual & Relatable / Bold & Provocative / Educational
5. **Code Snippet?** — If the topic involves a tool or workflow, include a code example formatted for screenshot
6. **Web Search Needed?** — If the topic is a recent AI tool, news event, launch, or trend, use web search BEFORE writing

If the user hasn't specified format or tone, **infer from the topic** and pick the best fit. Do not ask multiple clarifying questions — make a smart default and proceed.

---

## Step 2: Web Search (When Needed)

Use web search when the topic involves:
- A recently released AI tool, model, or framework
- A conference, launch event, or announcement
- Current statistics, benchmarks, or metrics
- Any claim where recency adds credibility

Search query examples:
- `"[tool name] launch features 2026"`
- `"[AI model] benchmark latency cost"`
- `"[company] AI announcement February 2026"`

Extract: specific numbers, dates, feature names, notable comparisons — these make tweets credible and shareable.

---

## Step 3: Select Format

### Tweet Generation Strategy
Generate 3-4 distinct, standalone tweets based on the provided topic/code snippets. Do NOT link them as a thread.
Pick 3-4 different formats from the menu below to provide variety.

### FORMAT MENU

| Format | Best For | Viral Trigger | Type |
|--------|----------|---------------|------|
| **Top X List** | News, tool launches, events | Curiosity gap + scannability | Thread |
| **Comparison** | Two competing tools/models | Saves audience time + "shocked me" | Thread |
| **How I Did It** | Personal workflow, results | Authority + aspiration | Thread |
| **Tutorial / Code Walk** | Technical education | Step-by-step value | Thread |
| **Production Pain Point** | Reliability, cost, outages | Immediate relatability | Thread |
| **Quick Tip** | Productivity hack, prompt trick | Instant value | Single |
| **Hot Take** | Contrarian opinion | Debate + shareability | Single |
| **Prediction** | Trends, future of AI | Stakes a position | Single |
| **Results/Proof** | Metrics, build-in-public | Credibility + FOMO | Single/Thread |
| **Mistake Story** | Lessons learned | Vulnerability + trust | Single/Thread |
| **Before/After** | Time saved, transformation | Concrete proof | Single |
| **Feature Announcement** | New product/tool capability | FOMO + news value | Thread |

---

## Step 4: Write the Content

### Universal Rules (Apply to Every Tweet)

1. **Line 1 = scroll stopper.** Specific, surprising, or bold. Never start with "I think" or vague statements.
2. **Use specific numbers.** Not "faster" → "3x faster". Not "many tools" → "7 tools".
3. **Short sentences.** Punchy. One idea per line. Aggressive line breaks.
4. **No fluff.** Every word earns its place.
5. **End with a hook** — question, cliffhanger, or CTA that drives replies/retweets.
6. **Max 1-2 hashtags.** Best performers: `#GenAI` `#AIAgents` `#MCP` `#BuildInPublic` `#MachineLearning` `#LLM` `#Python`
7. **No Threads:** DO NOT use `🧵`, do not number tweets. Each tweet must be standalone and ≤ 280 chars (excluding code snippets).

---

### Single Tweet Templates

#### PRODUCTION PAIN POINT
```
Your AI app just went down because [provider] had an outage.

Here's how to make it bulletproof with [X] lines of code:

[Solution or hook]

🧵
```

#### COST SAVINGS
```
We saved $[X]K/month on LLM costs with one config change.

Here's exactly how (with code):

🧵
```

#### QUICK TIP
```
This [timeframe] AI trick just saved me [time/effort]:

[Specific before → after]

[Tool or prompt used]
```

#### HOT TAKE
```
[Popular thing] is overrated.

Here's why [alternative] actually works better:

→ [Reason 1]
→ [Reason 2]
→ [Reason 3]

Change my mind.
```

#### BEFORE / AFTER
```
Before: [Problem / time spent]
After: [Solution / time saved]

The tool: [name]

Here's the exact workflow:
```

#### PREDICTION
```
Prediction: By end of [year], [specific capability] will be as common as [familiar thing].

Here's why:

→ [Reason 1]
→ [Reason 2]
→ [Reason 3]
```

#### RESULTS / PROOF
```
[Timeframe] ago, I [started doing X].

The results:

→ [Metric 1]: [result]
→ [Metric 2]: [result]
→ [Metric 3]: [result]

Here's exactly what I did:
```

#### MISTAKE STORY
```
I was wrong about [topic].

I thought [old belief].

But after [experience], here's what I now know:

[New insight]
```

---

### Code Snippet Guidelines

When the tweet involves a tool or technical workflow, include code formatted for screenshots.

**Rules:**
- **5–12 lines** — fits in a clean screenshot
- **Self-contained** — makes sense without extra context
- **Show the import** — brand/tool recognition
- **No long lines** — proper indentation, readable at a glance
- **Add a `#` comment** at the end to land the point: `# Auto-switches to Claude ✨`

**Template:**
```python
from [library] import [Client]

client = [Client](
    api_key="[key]",
    config={...}
)

response = client.[method](
    model="[model]",
    messages=[{"role": "user", "content": "Hello!"}]
)
# [What just happened in plain English] ✨
```

---

## Step 5: Output Format

### For a Single Tweet
```
**TWEET:**
[Full tweet, ready to copy-paste]

---

**WHY THIS WILL WORK:**
[2 sentences — scroll-stopper mechanic + engagement driver]

---

**REPLY HOOKS (pin as first comment):**
- [Hook 1 — question to spark replies]
- [Hook 2 — controversial follow-up]
- [Hook 3 — invite people to share their version]

---

**POSTING TIP:**
[Best time, visual to pair, whether to add a poll]
```

---

### Formatting the 3-4 Tweets Output (save as `.md` file when requested)

Use this exact file structure when generating the tweets or saving to a `tweets/` folder. DO NOT generate a thread, just 3-4 separate standalone tweets:

```markdown
# [Topic Title] - 3-4 Tweet Variations

## Tweet 1: [Format Name]

[Full tweet content completely ready to post]

**Why this works:** [1 sentence explanation]

---

## Tweet 2: [Format Name]

[Full tweet content completely ready to post]

**Why this works:** [1 sentence explanation]

---

## Tweet 3: [Format Name]

[Full tweet content completely ready to post]

**Why this works:** [1 sentence explanation]

---

## Tweet 4 (Optional): [Format Name]

[Full tweet content completely ready to post]

**Why this works:** [1 sentence explanation]
