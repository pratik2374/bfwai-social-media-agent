# Streaming Responses — Code Snippets

## Overview
How to enable real-time streaming for OpenAI responses. Make your GenAI apps feel instantly responsive instead of waiting 10 seconds for a block of text.

> **CRITICAL**: The snippets below must be EXTREMELY short. Focus purely on the core SDK usage.

---

## Python (Native SDK)

### Installation
```bash
pip install openai
```

### Code
```python
from openai import OpenAI
import os

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Write a haiku about AI"}],
    stream=True # Magic toggle for real-time
)

for chunk in response:
    print(chunk.choices[0].delta.content or "", end="", flush=True)
```
