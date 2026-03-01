# Day 6: Prompt Engineering - Tweet Thread

**Tweet 1:**
Day 6 of our 30-Day GenAI Beginner Series: Prompt Engineering.
If your AI generates generic, boring, or hallucinated responses, it's not the model's fault. It's your prompt.
Here are the 3 prompt techniques that changed my developer life ↓

---

**Tweet 2:**
1. Few-Shot Prompting
Don't just TELL the AI what to do. SHOW it.
Instead of: "Classify this tweet's sentiment."
Do this:
"Classify sentiment.
Tweet: 'I love this!' -> Positive
Tweet: 'This is awful' -> Negative
Tweet: [User Input] -> "
Accuracy skyrockets.

---

**Tweet 3:**
2. Chain of Thought (CoT)
If you force an LLM to answer immediately, it guesses. 
If you force it to think out loud, it reasons.
Just add this to your prompt: "Let's think through this step-by-step before answering."
Suddenly, GPT-4o starts solving complex logic puzzles correctly.

---

**Tweet 4:**
3. Role Prompting
Give the AI an identity with an explicit goal.
Instead of: "Write a React component."
Do this: "You are a Staff Engineer at Vercel. Write a highly optimized, accessible React component using Tailwind CSS. Focus on performance."
The tone and code quality completely shift.

---

**Tweet 5:**
```python
# The perfect prompt formula in code:
prompt = f"""
Role: {role}
Task: {task}
Examples: {few_shot_examples}
Constraints: {rules}
Reasoning: Think step-by-step before outputting the final JSON.
"""
```

---

**Tweet 6:**
Prompt engineering isn't a dark art. It's just clear communication with a very smart, literal intern.
Want our cheat sheet of 50 production-ready prompts?
Check out the `gen-ai-experiments` repository!
Follow @BuildFastWithAI to catch our massive Day 7 Agent project.
#LearnAI #Day6 #Prompts

---

**WHY THIS WILL WORK:**
Provides immediate, actionable value. The before/after examples vividly demonstrate *why* prompt engineering matters, overcoming the "AI is just a magic black box" misconception beginners have.
