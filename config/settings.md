# Content Engine Settings

## Brand Information

```yaml
brand_name: "Build Fast with AI"
tagline: "GenAI Launchpad and Content Engine"
description: "Build Fast with AI provides comprehensive courses, tutorials, and a massive repository of 130+ production-ready Gen AI applications and agents."

# Links
website: "https://www.buildfastwithai.com/"
docs: "https://github.com/BuildFastWithAI/gen-ai-experiments"
github_experiments: "https://github.com/BuildFastWithAI/gen-ai-experiments"
blog: "https://buildfastwithai.com/blog"
twitter_handle: "@shubh_ent"
linkedin_url: "https://www.linkedin.com/company/build-fast-with-ai/"
community: "https://buildfastwithai.com/courses"

# CTAs to include in content
cta_github: "⭐ Star our gen-ai-experiments repo: github.com/BuildFastWithAI/gen-ai-experiments"
cta_twitter: "Follow @shubh_ent for daily AI tutorials"
cta_docs: "📚 Explore 130+ open source apps: github.com/BuildFastWithAI/gen-ai-experiments"
cta_try: "🚀 Learn AI from scratch: buildfastwithai.com"
```

---

## Content Defaults

```yaml
# SDK & Package Info
python_package: "openai"
js_package: "openai"
python_version: "3.9+"
node_version: "18+"

# Default Models (for examples — always use latest stable)
default_provider: "openrouter"
default_model_openai: "openai/gpt-4o"
default_model_anthropic: "anthropic/claude-3-5-sonnet"
default_model_google: "google/gemini-pro-1.5"
default_model_fast: "cerebras/llama-3.1-70b"

# Tweet settings
max_tweet_length: 280
typical_thread_length: 5-8
code_snippet_max_lines: 15

# LinkedIn settings
target_post_length: "1300-2000 characters"
max_bullet_points: 5

# Blog settings
technical_blog_length: "1500-3000 words"
coding_blog_length: "1000-2000 words"

# Hashtags
default_hashtags_twitter: "#BuildFastWithAI #LLM #GenAI #Python #OpenRouter"
default_hashtags_linkedin: "#AI #LLM #GenAI #VibeCoding #BuildFastWithAI"

# Company-specific hashtags
company_hashtags: "#BuildFastWithAI #GenAILaunchpad #AIExperiments"
```

---

## API Environment Variables

Content should assume these are set:

```bash
# Required for unified routing
OPENROUTER_API_KEY=your_openrouter_key

# Or specific provider keys if demonstrating native direct SDKs
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
CEREBRAS_API_KEY=your_cerebras_key
```

---

## Output Folder Structure

```
output/
├── week-1/
│   ├── prompts/
│   │   └── {bucket}-{title}.md
│   ├── cookbooks/
│   │   └── {bucket}-{title}.ipynb
│   ├── tweets/
│   │   └── {bucket}-{title}-tweet.md
│   ├── linkedin/
│   │   └── {bucket}-{title}-linkedin.md
│   ├── blogs/
│   │   ├── technical/
│   │   │   └── {bucket}-{title}-blog.md
│   │   └── coding/
│   │       └── {bucket}-{title}-tutorial.md
│   ├── snippets/
│   │   └── {bucket}-{title}-snippets.md
│   └── guides/
│       └── {language}-integration-guide.md
├── week-2/
│   └── ...
└── samples/
    └── ...
```

---

## Core Code Patterns

### Basic OpenRouter Setup via OpenAI API (Python)
```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.getenv("OPENROUTER_API_KEY"),
    base_url="https://openrouter.ai/api/v1"
)

response = client.chat.completions.create(
    model="anthropic/claude-3.5-sonnet",
    messages=[{"role": "user", "content": "Hello!"}]
)
print(response.choices[0].message.content)
```

### Basic Cerebras Setup via OpenAI API (Python)
```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.getenv("CEREBRAS_API_KEY"),
    base_url="https://api.cerebras.ai/v1"
)

response = client.chat.completions.create(
    model="llama3.1-70b",
    messages=[{"role": "user", "content": "Explain vibe coding."}]
)
print(response.choices[0].message.content)
```

---

## Quality Checklist

Before considering content complete:

### Cookbooks & Prompts
- [ ] All code cells run without errors
- [ ] Uses native SDKs with base_url overrides
- [ ] Demonstrates fast builder patterns (Cursor/v0)
- [ ] API keys use environment variables
- [ ] CTA with GitHub star at the end

### Tweets
- [ ] Hook stops the scroll
- [ ] Each tweet under 280 characters
- [ ] Code snippets are short (13-14 lines)
- [ ] CTA with docs or GitHub link

### LinkedIn
- [ ] 1300-2000 character range
- [ ] Builder/tutorial narrative
- [ ] No links in main post
- [ ] Engaging question at end
- [ ] Link in first comment section

### Technical Blogs
- [ ] 1500-3000 words
- [ ] Architecture diagrams included
- [ ] Benchmark data where applicable
- [ ] Working code examples
- [ ] Links to open source repo

### Code Snippets
- [ ] Python, JavaScript versions
- [ ] Copy-paste ready
- [ ] Environment variable setup shown

---

## Tone Guidelines

### Voice
- Action-oriented: "Let's build X in under 5 minutes..."
- Developer empathy (understand friction in AI ops)
- Pragmatic and speed-driven
- Technically rigorous but accessible
- Fast-paced, value-dense

### Avoid
- Buzzword overload
- "Simply" or "just" (implies it's easy)
- Overly salesy language
- Vague claims without data
- Legacy complex infrastructure discussions

### Use
- Active voice
- Concrete examples with real code
- "Vibe coding" concepts
- "Here's how to..." framing
- Comparisons showing how quickly things can be built now
