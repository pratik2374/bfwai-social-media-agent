# OpenAI API — Code Snippets

## Overview
A quick setup for making your first OpenAI API call in just three lines of code. The perfect start to our 30-day Beginner Series.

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
    messages=[{"role": "user", "content": "Hello AI!"}]
)
print(response.choices[0].message.content)
```
