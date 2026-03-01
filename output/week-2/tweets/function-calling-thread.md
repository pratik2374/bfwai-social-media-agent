# Day 4: Function Calling - Tweet Thread

**Tweet 1:**
Day 4 of our 30-Day GenAI Beginner Series: Function Calling.
Right now, your AI is trapped inside a text box. It can't read the internet, check a database, or send an email.
Here is how to set it free ↓

---

**Tweet 2:**
Function Calling (or Tool Use) is how you give an LLM hands.
Instead of the model just generating text, you teach it the "shape" of your code functions.
When the user asks for something specific, the model outputs a JSON payload telling YOU to run the function.

---

**Tweet 3:**
Here is what the code looks like. 
You simply pass an array of `tools` into the API call:

```python
# The LLM knows it has this tool available
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Weather in Tokyo?"}],
    tools=[get_weather_tool_definition]
)
# It returns JSON: {"location": "Tokyo"} ✨
```

---

**Tweet 4:**
The flow:
1. User asks question.
2. LLM realizes it needs the weather tool. It returns JSON.
3. YOUR CODE catches the JSON, hits a real weather API, and gets the temperature.
4. YOUR CODE sends the temperature back to the LLM.
5. The LLM writes the final English sentence.

---

**Tweet 5:**
Function calling is the bridge between chatbots and autonomous agents.
Once you master this, you can build an AI that books calendar invites, queries SQL databases, or controls IoT devices.

---

**Tweet 6:**
Want to see a working example? 
We have a full weather app utilizing Function Calling in the `gen-ai-experiments` repo.
Follow @BuildFastWithAI for Day 5: Embeddings (The magic behind AI memory).
#LearnAI #Day4 #Functions

---

**WHY THIS WILL WORK:**
It takes a concept that sounds extremely difficult and breaks it down into a simple 5-step flow. Essential for the 30-day beginner journey.
