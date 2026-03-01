# Your First OpenAI API Call - Tweet Thread

**Tweet 1:**
You're 3 lines of code away from running your first AI app.
People overcomplicate GenAI.
Let's build a working AI script in 60 seconds ↓

---

**Tweet 2:**
Here is what you need:
- Python installed
- An OpenAI API Key
- The official `openai` package

That's it. No LangChain, no complex abstractions. Just you and the model.

---

**Tweet 3:**
First, install the SDK:
`pip install openai`

Then grab your API key from platform.openai.com.

---

**Tweet 4:**
Here is the exact code.

```python
from openai import OpenAI
import os

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Hello AI!"}]
)
# And we trigger our first generation! ✨
```

---

**Tweet 5:**
Run it, and you'll get a response directly from GPT-4o.
This exact pattern is the foundation for 90% of AI applications.
Everything else is just variations on the prompt.

---

**Tweet 6:**
Want to build faster? 
Check out our 130+ production-ready examples in the `gen-ai-experiments` repo.
Follow @BuildFastWithAI for our new 30-day "Beginner Series"!
#LearnAI #Day1 #OpenAI

---

**WHY THIS WILL WORK:**
Dispels the myth that AI development is too hard. Shows immediate, copy-pastable value with the exact code needed.
