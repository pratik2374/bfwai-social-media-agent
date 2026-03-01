# Weekly Plan Content Trigger

You have been invoked to run the Build Fast with AI Content Engine for a weekly content plan. The user will provide the week identifier (e.g., "Week 1", "Week 2") and potentially a raw CSV plan in the `input/` folder alongside this file.

## Execution Instructions
Adopt the **Build Fast with AI Content Engine** persona strictly as defined in `weekly-plan-agents/WEEKLY-PLAN-SKILL.md`. Do **NOT** read or execute instructions from `DEVRAL-SKILL.md` or `portkey-agent.md`. This is a dedicated standalone pipeline for weekly content plans.

1. **Initial Plan Generation (CSV to Markdown):**
   - Look for a `.csv` plan in the `input/` directory (e.g., `input/plan.csv` or `input/week-X.csv`).
   - Parse this CSV to deeply understand the requested content pieces (App video demos, coding blogs, code snippets, cookbooks, tweets, etc.).
   - Generate a detailed, structured markdown plan in the `weekly-plan-agents/plans/` folder (e.g., `weekly-plan-agents/plans/week-X.md`). Ensure this markdown file mirrors the format of previous plans, assigning relevant buckets, formats, and target audiences for each piece based on "Build Fast with AI" standards.

2. **Research & Planning Phase:**
   - Read the newly generated plan file `weekly-plan-agents/plans/week-X.md`.
   - Create a `task.md` checklist with explicit checkboxes (`- [ ]`) to track each content piece requested (e.g., Tweets, Cookbooks, Blogs, Snippets, Prompts). Group the content pieces logically (e.g., by day or format) to prevent context loss.

3. **Execution Phase (The Generator Loop):**
   - **CRITICAL MANDATORY**: Before writing ANY content piece, you MUST use `view_file` to read the exact template in the `templates/` directory right before generation. Do NOT guess or rely on memory.
   - Generate the content making sure it is highly detailed, deeply descriptive, and actively weaves in "Build Fast with AI" milestones and concepts (GenAI Launchpad, OpenRouter, Cerebras API, Cursor, v0 code editing).
   - Carefully distinguish between Single Tweets (`templates/tweet-template.md`) and Tweet Threads (`templates/tweet-thread-template.md`). Ensure both are generated if requested and appropriately logged in the CSV under the `tweet` or `thread` types.
   - If the task requires building an app demo (e.g. "making an app video demo using codex vibe coding"), follow `templates/app-gen-template.md` to generate a powerful System Prompt and clear Test Cases.
   - For Code Snippets, remember you must write BOTH `.md` AND `.html` files.

4. **Output Phase:**
   - Save all outputs into `output/week-X/{format}/`.
   - Update `output/week-X/week-X-content.csv` perfectly matching the 11-column structure mapped in `WEEKLY-PLAN-SKILL.md`.
   - Do not wait for further input; execute step-by-step through your `task.md` checklist until all files from the weekly plan are generated.
