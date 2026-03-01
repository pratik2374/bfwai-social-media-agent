# Function Calling — Code Snippets

## Overview
How to give your LLM access to external tools using Function Calling (Tool Use). This transforms an LLM from a text generator into an active agent.

> **CRITICAL**: The snippets below must be EXTREMELY short. Focus purely on the core SDK usage.

---

## Python (Native SDK)

### Installation
```bash
pip install openai
```

### Code
```python
import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# Define the tool structure
tools = [{
    "type": "function",
    "function": {
        "name": "get_weather",
        "parameters": {"type": "object", "properties": {"location": {"type": "string"}}}
    }
}]

# The LLM chooses to call the tool based on the prompt
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "What's the weather in Tokyo?"}],
    tools=tools
)

# See what the model decided! ✨
print(response.choices[0].message.tool_calls)
```
