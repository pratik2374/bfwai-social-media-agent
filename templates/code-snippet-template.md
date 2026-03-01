# Code Snippet Template

Use this structure when generating standalone code snippets for Build Fast with AI, optimized for docs, social media, and quick reference in the `gen-ai-experiments` repo.

---

## File Structure

```markdown
# [Model / Feature Name] — Code Snippets

## Overview
[1-2 sentence description of what these snippets demonstrate, e.g., "A quick setup for the new Llama 3.1 model using OpenRouter's native SDK."]

> **CRITICAL**: The snippets below must be EXTREMELY short (13-14 lines maximum). If longer, they will physically overflow the dashboard renderer. Cut all non-essential boilerplate. Focus purely on the core Native SDK or API usage.

---

## Python (Native SDK / OpenRouter / Cerebras)

### Installation
```bash
pip install openai
```

### Code
```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://api.cerebras.ai/v1", # or https://openrouter.ai/api/v1
    api_key=os.getenv("API_KEY")
)

response = client.chat.completions.create(
    model="llama3-8b-8192",
    messages=[{"role": "user", "content": "Hello AI!"}]
)
print(response.choices[0].message.content)
```

---

## JavaScript / Node.js

### Installation
```bash
npm install openai
```

### Code
```javascript
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.API_KEY
});

const response = await client.chat.completions.create({
  model: "meta-llama/llama-3-8b-instruct",
  messages: [{ role: "user", content: "Hello AI!" }]
});
console.log(response.choices[0].message.content);
```

---

## cURL (REST API)

```bash
curl https://api.cerebras.ai/v1/chat/completions \
  -H "Authorization: Bearer $CEREBRAS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "llama3-8b-8192",
    "messages": [{"role": "user", "content": "Hello AI!"}]
  }'
```

---

## Snippet Rules

1. **Self-contained**: Each snippet must run independently
2. **Copy-paste ready**: No pseudo-code or placeholders (except API keys)
3. **Minimal**: Show the Native SDK implementation, not boilerplate
4. **RESTRICT LENGTH**: Snippets MUST be extremely concise, targeting 13-14 lines maximum.
5. **Modern SDKs**: Use the official OpenAI SDK structure with custom `base_url` to showcase Cerebras, OpenRouter, or Groq.

---

## File Naming

Format: `{provider}-{model-name}-snippets.md`

Examples:
- `cerebras-llama3-snippets.md`
- `openrouter-claude-3-5-snippets.md`
- `native-sdk-gpt4o-snippets.md`

---

## Image File (MANDATORY)

After saving the `.md` snippet file, you **MUST** call `generate_snippet_image` to create a paired `.html` file:

```
generate_snippet_image(
  code        = <the Python code block from ## Python section, plain text>,
  language    = "python",
  filename    = "{provider}-{model-name}-snippets.py",
  output_path = "output/week-X/snippets/{provider}-{model-name}-snippets.html"
)
```

Both files must exist together in `output/week-X/snippets/`:
```
{provider}-{model-name}-snippets.md   ← markdown content
{provider}-{model-name}-snippets.html ← styled code image
```
