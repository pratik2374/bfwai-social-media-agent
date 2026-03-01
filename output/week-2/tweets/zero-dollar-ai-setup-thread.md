# $0 AI Setup - Tweet Thread

**Tweet 1:**
My $0 AI setup that beats $200/month tools.
Stop overpaying for monthly SaaS subscriptions.
Here is exactly what you are overpaying for, and the free alternatives I use daily ↓

---

**Tweet 2:**
The $200/mo Stack you are probably paying for:
- ChatGPT Plus ($20)
- GitHub Copilot ($10)
- AI Search ($20)
- Assorted wrappers ($150)

You're paying for convenience, not capability.

---

**Tweet 3:**
The Free $0 Stack:
1. Local Models: Ollama.
Run Llama 3 8B or Mistral locally on your Mac. No API costs, total privacy.
Just type `ollama run llama3` in your terminal.

---

**Tweet 4:**
2. Coding Assistant: Continue.dev
A free, open-source extension for VS Code.
Point it to your local Ollama instance or use free tier APIs.
It replaces Copilot entirely.

---

**Tweet 5:**
```json
// My exact Continue.dev config for free coding:
{
  "models": [
    {
      "title": "Ollama - Llama 3",
      "provider": "ollama",
      "model": "llama3"
    }
  ],
  "tabAutocompleteModel": {
     "provider": "ollama",
     "model": "starcoder2"
  }
}
```

---

**Tweet 6:**
3. AI CLI: Aider (paired with OpenRouter free tier).
Use Aider in your terminal for pair programming.
Combine it with the OpenRouter API (which has excellent free-tier routing for Llama 3 and Gemma models).

---

**Tweet 7:**
You don't need to spend $2,400 a year to build AI apps.
Want my complete config files for this setup?
Check the `gen-ai-experiments` repository. We open-sourced the entire dev environment.
Follow @BuildFastWithAI for more developer tips.
#DevTools #FreeSoftware

---

**WHY THIS WILL WORK:**
Tool comparisons inherently drive high shares and bookmarks. By promising a free alternative to an expensive stack, it creates high utility and FOMO.
