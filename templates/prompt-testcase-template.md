# App Prompt and Test Case Template

> **How this template works:**
> When the plan calls for building an app or doing a video demo (e.g., "making a app video demo using codex code editor vibe coding"), the agent should generate a specialized **System Prompt** to build that app, accompanied by a **Test Case** that the user can run to verify the generated app's functionality.

---

## File Structure

```markdown
# App Prompt & Test Case: [App Name]

## 🛠️ System Prompt

Copy and paste this prompt into Cursor, Windsurf, v0, or your favorite AI coding editor to instantly build the application.

```text
Act as an expert Full-Stack AI developer building [App Name] for Build Fast with AI's gen-ai-experiments.

### GOAL:
[1-2 sentences explaining what the app should do]

### TECH STACK:
- Frontend: React, Tailwind CSS (or similar UI library)
- Backend/AI: [Specify Native SDK, OpenRouter, Cerebras, LangChain, etc.]

### CORE FEATURES:
1. [Feature 1]
2. [Feature 2]
3. [Feature 3]

### RULES & CONSTRAINTS:
- The UI MUST be modern, clean, and shareable on Twitter (dark mode, glassmorphism).
- ALL configuration (API keys, settings, model dropdowns) MUST be placed in a collapsible left Sidebar.
- Provide a single copy-paste ready component file if using v0, or a clean folder structure if building locally.
- Include a 'Powered by Build Fast with AI' branding badge.
```

## ✅ Test Cases

Run these tests after generating the app to verify it works perfectly.

### Test Case 1: API Configuration Setup
1. **Action:** Open the sidebar and enter your API Key. Select the specific model from the dropdown.
2. **Expected Result:** The UI should masking the API key correctly and persist the model selection in state without crashing.

### Test Case 2: Core Functionality
1. **Action:** Provide the following input: `[Specific Test Input]` and click Generate/Submit.
2. **Expected Result:** The application should stream the response from the LLM, showing a loading indicator, and display the final output in a styled result card.

### Test Case 3: Error Handling
1. **Action:** Submit a request without providing an API key.
2. **Expected Result:** A clean UI error or toast notification should appear stating "Please provide an API key in the sidebar configuration."
```

## Strategy for Generation
- Keep the `System Prompt` highly actionable for an AI agent/copilot.
- Keep the `Test Cases` simple and user-focused so a human can quickly run them to verify the AI's code.
