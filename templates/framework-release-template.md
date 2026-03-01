---
name: Framework Release Documentation Generator
description: Creates simplified beginner-friendly documentation and migration guides when new versions of AI frameworks are released (LangChain, LlamaIndex, CrewAI, AutoGen, etc.)
---

# Framework Release Documentation Generator

Generate **beginner-friendly documentation**, **migration guides**, and **cookbooks** for new AI framework releases when the user provides:
- **Framework name** (e.g., LangChain, LlamaIndex, CrewAI, AutoGen, Haystack)
- **Version number** (e.g., v0.3.0, v2.0)

⚠️ **MANDATORY RULE**  
ALWAYS perform a **web search** to:
- Find official release notes and changelog
- Identify breaking changes
- Discover new features and capabilities
- Find community feedback and pain points

Never assume what changed.

---

## Output Delivery

You will generate the following outputs and log them to your `week-X-content.csv` (or `{model}-launch-content.csv`) using the standard 11-column format. You should assign the `type` values exactly as prescribed (`blog_technical`, `cookbook`, `guide`, etc.):

1. **Simplified Documentation (`blog_technical` / `guide`)**
2. **Migration Guide (`guide` / `blog_technical`)**
3. **Quick Start Cookbook (`cookbook`)**

---

## 1. Simplified Documentation Template

**Purpose:** Translate official (often complex) documentation into beginner-friendly language

**Format:**
````markdown
# [Framework] v[Version] - Simplified Documentation

[![Gen AI Experiments](https://img.shields.io/badge/Gen%20AI%20Experiments-GenAI%20Bootcamp-blue?style=for-the-badge&logo=artificial-intelligence)](https://github.com/buildfastwithai/gen-ai-experiments)

> **📚 Beginner-friendly guide to [Framework] v[Version]**  
> Last Updated: [Date]  
> By: @BuildFastWithAI

## 🎯 What's New in v[Version]

### TL;DR
[3-sentence summary of major changes]

### Major Updates
#### ✨ New Features
- **[Feature 1]**: What it does in plain English / Why it matters
- **[Feature 2]**: What it does in plain English / Why it matters

#### 🔄 Breaking Changes
- **[Change 1]**: What changed and how to update code
- **[Change 2]**: What changed and how to update code

## 🚀 Quick Start building with AI

### Installation
```bash
pip install [framework]==[version]
```

### Your First Program (60 seconds)
```python
# Minimal working example using OpenRouter or Cerebras
[Simple code that works]
```

## 🧠 Core Concepts & 🔑 Key Features
[Detailed explanations of how developers can build fast using these new primitives]

## ⚡ Best Practices & Tools
- Remember to use Cursor for faster iteration.
- Run tests quickly using `pytest` or basic scripts.

---
*Created by @BuildFastWithAI*
````

---

## 2. Migration Guide Template

**Purpose:** Help users upgrade from the previous version with minimal pain.

**Format:**
````markdown
# [Framework] Migration Guide: v[OldVersion] → v[NewVersion]

[![Gen AI Experiments](https://img.shields.io/badge/Gen%20AI%20Experiments-GenAI%20Bootcamp-blue?style=for-the-badge&logo=artificial-intelligence)](https://github.com/buildfastwithai/gen-ai-experiments)

> **🚀 Upgrade your [Framework] projects to v[Version]**  
> By: @BuildFastWithAI

## 🤔 Should You Migrate?
[Explain pros, cons, and risk level of migrating immediately versus holding off]

## 🚨 Breaking Changes Overview
| Change Type | Severity |
|-------------|----------|
| API Changes | High |
| Removed Features | High |

### Breaking Change #1: [Title]
**Before (v[OldVersion]):**
```python
[old code]
```

**After (v[NewVersion]):**
```python
[new code]
```
**Migration steps:** [How to efficiently refactor this across an entire project, potentially using agents like Cursor to automate it]

## 🔄 Step-by-Step Modernization
[Explain how to rewrite older architectures using the newer paradigms introduced in the latest framework release]

---
*Maintained by: @BuildFastWithAI*
````