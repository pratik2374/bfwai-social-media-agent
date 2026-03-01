# Multi-Agent mistake - Tweet Thread

**Tweet 1:**
I built a 5-agent LangGraph system for our SaaS.
It cost $2,000 in API credits in one weekend and crashed production.
Here is my $2K mistake so you don't repeat it ↓

---

**Tweet 2:**
The goal was simple: Automate our customer support triage.
We created:
1. Receptionist Agent
2. Tech Support Agent
3. Billing Agent
4. Escalation Agent
5. Supervisor Agent to route them all.

---

**Tweet 3:**
It looked beautiful on the architecture diagram.
But in practice? It was an infinite loop nightmare.
The Supervisor kept bouncing complex edge cases between Billing and Tech Support because neither felt "confident" enough to answer.

---

**Tweet 4:**
Every bounce was a new LLM call.
With GPT-4o context windows filling up with the previous agent's reasoning, each loop cost exponentially more tokens.
100 users hit the infinite loop. The bill skyrocketed.

---

**Tweet 5:**
What I learned:
Stop building multi-agent systems when a simple routing function will do.
We replaced the entire 5-agent monstrosity with ONE single LLM call that outputs a JSON router ticket, and classic Python `if/else` statements for the execution.

---

**Tweet 6:**
If you don't need independent, non-deterministic reasoning steps, don't use agents.
Multi-agent systems are for open-ended research, not deterministic triage.

---

**Tweet 7:**
I completely rewrote the architecture using a deterministic Agentic RAG flow instead.
You can view the new, stable code in the `gen-ai-experiments` repo.
Follow @BuildFastWithAI for more expensive lessons learned the hard way.
#MultiAgent #Lessons

---

**WHY THIS WILL WORK:**
Vulnerability builds trust. A failure story with actual financial consequences ($2K) makes developers stop scrolling immediately. It warns them against a very common mistake (over-engineering agents).
