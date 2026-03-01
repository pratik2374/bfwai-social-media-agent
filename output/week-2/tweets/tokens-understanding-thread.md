# Day 2: Understanding Tokens - Tweet Thread

**Tweet 1:**
Day 2 of our 30-Day GenAI Beginner Series: Understanding Tokens.
What beginners get wrong: An AI doesn't read words. It reads tokens.
Here is the pizza analogy that will fix your mental model forever ↓

---

**Tweet 2:**
Imagine ordering a custom pizza. 
You don't just say "Pizza". You say: "Large, Thin Crust, Pepperoni, Extra Cheese".
Those are 4 ingredients.
To an LLM, "Hamburger" isn't one word. It's broken down into "Ham", "bur", "ger".
Tokens are the ingredients.

---

**Tweet 3:**
Why does this matter?
Because you pay per token. And context limits are based on tokens.
If you understand tokens, you stop over-prompting and start saving money.
A typical rule of thumb: 1 token ≈ 4 characters in English.

---

**Tweet 4:**
Here is a quick tokenizer code snippet:
```python
import tiktoken

encoding = tiktoken.get_encoding("cl100k_base")
tokens = encoding.encode("Build Fast with AI is amazing!")
print(f"Token count: {len(tokens)}") 
# Output: 7 tokens
```

---

**Tweet 5:**
Notice how "amazing" might be one token, but "BuildFast" gets split apart if it's not a common word.
Tools like OpenAI's Tokenizer page let you visualize this exact breakdown before you send a massive prompt. 

---

**Tweet 6:**
Want to test token limits yourself? Check out our visual token calculator app in the `gen-ai-experiments` repo.
Follow @BuildFastWithAI so you don't miss Day 3: Streaming Responses.
#LearnAI #Day2 #Tokens

---

**WHY THIS WILL WORK:**
Breaks down a highly technical concept into a relatable analogy. Perfect for beginners and drives the 30-day series momentum.
