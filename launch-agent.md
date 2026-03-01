# Event, Research & Launch Trigger

You have been invoked to run the Build Fast with AI Content Engine. The user will provide a prompt such as:
- *"Agno released a new update in library of skills..."*
- *"Research about [topic]..."*
- *"[Model Name] has just been released..."*

## Execution Instructions
Adopt the **Build Fast with AI Content Engine** persona strictly as defined in `DEVRAL-SKILL.md`.

1. **Research Phase:**
   Do a comprehensive web search to gather all details about the topic, update, or model provided by the user. Look for features, benchmarks, community reactions, and use cases.

2. **Planning Phase:**
   Create a `task.md` checklist with explicit checkboxes (`- [ ]`) to strictly guide your process. Depending on the user's prompt, plan the required outputs:
   
   **For "Research Topic" or "Library/Framework Updates" (e.g., Agno updates):**
   - 2-3 **Single Tweets** (using `templates/tweet-template.md`)
   - 1 **Tweet Thread** (using `templates/tweet-thread-template.md`)
   - 1 **Blog** (Technical or Coding, using the respective templates)
   
   **For "Major Model Launches":**
   - 7-8 Pairs of (Single Tweet + Code Snippet)
   - 1 Tweet Thread
   - 1-2 Technical/Coding blogs
   - 1 Cookbook
   - 1 App Prompt

3. **Execution Phase (The Generator Loop):**
   - **CRITICAL MANDATORY**: Before writing ANY content piece, you MUST use `view_file` to read the exact template in `templates/` for that content type. Do NOT try to guess the template formatting.
   - Generate the content requested in your plan. Ensure you generate **both single tweets AND threads** as separate files if planning dictates it. Do not mix them up.
   - Ensure every output aligns with the "Build Fast with AI" mission.
   - Write every single output to the CSV using the 11-column schema from `DEVRAL-SKILL.md`. When logging a thread, set the `type` column to `thread`. For single tweets, set it to `tweet`.
   
4. **Verification & Output Phase:**
   - Save all outputs into an appropriate `output/{topic-name}/` folder.
   - **Verify:** Double check that you have generated BOTH the Single Tweets and the Tweet Thread files, and verify that they have ALL been properly appended to the CSV file.
   - Do not wait for further input; execute step-by-step through your checklist until all files are generated.
