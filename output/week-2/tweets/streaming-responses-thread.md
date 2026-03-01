# Day 3: Streaming Responses - Tweet Thread

**Tweet 1:**
Day 3 of our 30-Day GenAI Beginner Series: Streaming Responses.
If your AI app takes 10 seconds to respond, your users will leave.
Here is how to make it feel 10x faster with one line of code ↓

---

**Tweet 2:**
The old way: "Batching".
You send the prompt, the model thinks, generates the entire 500-word essay, and then sends it all back at once.
Result: The user stares at a loading spinner for 15 seconds.

---

**Tweet 3:**
The new way: "Streaming".
As soon as the LLM generates the first word, it sends it to the user. Then the second. Then the third.
The total generation time is the same, but the *perceived* latency drops to milliseconds.

---

**Tweet 4:**
Here is the exact code. It's literally just adding `stream=True`.

```python
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Write a haiku"}],
    stream=True # Magic toggle for real-time ✨
)

for chunk in response:
    print(chunk.choices[0].delta.content, end="", flush=True)
```

---

**Tweet 5:**
Streaming completely changes the UX.
It turns a clunky "submit and wait" form into a conversational, real-time interface.
Always use streaming for user-facing text generation. Save batching for background data processing.

---

**Tweet 6:**
Want to see streaming in action?
Check out our production-ready React chat template in the `gen-ai-experiments` repo.
Follow @BuildFastWithAI to catch Day 4: Function Calling.
#LearnAI #Day3 #Streaming

---

**WHY THIS WILL WORK:**
Addresses a massive frustration points for beginners (slow apps). Gives them an instant, 1-line solution that immediately improves their project.
