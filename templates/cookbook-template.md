---
name: AI Model Notebook Generator
description: Automatically creates end-to-end Google Colab notebooks for any newly released AI model when the user provides the model name and provider.
---

# AI Model Notebook Generator

Generate a **production-ready Google Colab notebook** for any new AI model release when the user mentions:
- **Model name**
- **Provider**

⚠️ **MANDATORY RULE**  
ALWAYS perform a **web search** to verify:
- Official SDK / API syntax
- Correct model initialization
- Latest capabilities
- Pricing / token usage (if available)

Never assume syntax.

---

## Setup Instructions

Use the **model name and provider specified by the user** to create the notebook.

---

## Required Header (MUST BE FIRST CELL IN EVERY NOTEBOOK)

Add the following **Markdown cell at the very top** of every notebook:

```markdown
<img src="https://drive.google.com/uc?export=view&id=1wYSMgJtARFdvTt5g7E20mE4NmwUFUuog" width="200">

[![Gen AI Experiments](https://img.shields.io/badge/Gen%20AI%20Experiments-GenAI%20Bootcamp-blue?style=for-the-badge&logo=artificial-intelligence)](https://github.com/buildfastwithai/gen-ai-experiments)
[![Gen AI Experiments GitHub](https://img.shields.io/github/stars/buildfastwithai/gen-ai-experiments?style=for-the-badge&logo=github&color=gold)](http://github.com/buildfastwithai/gen-ai-experiments)

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/[NOTEBOOK_ID])

## Master Generative AI in 8 Weeks

**What You'll Learn:**
- Cutting-edge Generative AI tools & frameworks
- 6 weeks of hands-on, project-based learning
- Weekly live mentorship
- No prior coding experience required
- Access to an innovation-driven community

Transform your AI ideas into reality through hands-on projects and expert mentorship.

👉 [Start Your Journey](https://www.buildfastwithai.com/genai-course)
```

---

## Model Capability Discovery

Perform a **web search** to identify the model’s strengths and capabilities.

Based on findings, dynamically include relevant sections such as:
- Chat / Conversational AI
- Text Generation
- Code Generation
- Image Generation
- Multimodal (Text + Image + Audio)
- Agentic Reasoning
- Tool Calling / Function Calling
- Long-context understanding

⚠️ Only include capabilities the model **actually supports**.

---

## Notebook to Generate

### File Name
```
01_[ModelName]_Testing.ipynb
```

---

## Notebook Structure

| Section | Description |
|-------|-------------|
| Setup | Install dependencies, imports, environment variables |
| Model Initialization | Initialize model using official SDK |
| Basic Testing | Minimal API calls |
| Capabilities (Simple) | Simple demonstrations |
| Capabilities (Advanced) | Complex real-world examples |
| Why This Model Excels | Explain strengths with examples |
| Use Case Examples | Meaningful real-world applications |
| Summary | Key takeaways |

---

## Implementation Guidelines

- Code must be **simple and beginner-friendly**
- Use **minimal markdown**
- Every code cell MUST produce output
- Use **Colab secrets** for keys:
  ```python
  from google.colab import userdata
  api_key = userdata.get("API_KEY_NAME")
  ```
- Never hardcode secrets
- Include basic **error handling**
- Runtime must stay under **15 minutes**

---

## Conditional Add-ons (ONLY IF SUPPORTED)

### Agentic Capabilities
- Prefer **Agno agents**
- If user specifies CrewAI, LangGraph, etc., use that
- ALWAYS web search correct syntax

### RAG (ONLY if model is strong at text generation)
- Simple RAG using small corpus + FAISS / Chroma

### Image Generation
- Generate 1–2 images
- Display inline outputs

### Multimodal
- Test all supported modalities

### Tools
- Use Tavily when web access is needed

### Evaluation & Benchmarking
- Include latency, token usage, cost
- Skip if pricing unavailable

---

## Quality Checklist

- [ ] Runs cleanly in new Colab
- [ ] No hardcoded API keys
- [ ] All outputs visible
- [ ] Clear variable naming
- [ ] Error handling included
- [ ] Performance metrics included
- [ ] Cost estimation included
- [ ] @BuildFastWithAI branding present

---

## Best Practices

- Use meaningful real-world examples
- Prefer clarity over cleverness
- Keep notebooks concise

---

*Maintained by: @BuildFastWithAI*
