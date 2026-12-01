window.PROMPT_POCKET = {
  "entries": [
    {
      "id": "0",
      "category": "Prompting",
      "term": "BLUF",
      "meaning": "Bottom Line Up Front",
      "description": "Ask for the answer or recommendation first, with supporting details after it.",
      "example": "BLUF: Based on these test results, is the release ready? Give the decision first and explain the two main reasons.",
      "kind": "Shorthand",
      "builder": true
    },
    {
      "id": "1",
      "category": "Prompting",
      "term": "TL;DR",
      "meaning": "Too Long, Didn’t Read",
      "description": "Ask for a brief summary of a long input. Specify the details you need to keep.",
      "example": "TL;DR: Summarise these meeting notes in three bullets. Keep all decisions, owners and deadlines.",
      "kind": "Shorthand",
      "builder": true
    },
    {
      "id": "2",
      "category": "Prompting",
      "term": "ELI5",
      "meaning": "Explain Like I’m Five",
      "description": "Ask for familiar language and a simple example when learning a new topic.",
      "example": "ELI5: Explain how a password manager works using one familiar analogy.",
      "kind": "Shorthand",
      "builder": true
    },
    {
      "id": "7",
      "category": "Prompting",
      "term": "FAQ",
      "meaning": "Frequently Asked Questions",
      "description": "Turn source material into short questions and answers for a specific audience.",
      "example": "FAQ: Turn this setup guide into five questions and answers for first-time users.",
      "kind": "Format",
      "builder": true
    },
    {
      "id": "58",
      "category": "Chat",
      "term": "WDYM",
      "meaning": "What do you mean?",
      "description": "Ask the assistant to clarify something it just said. Quote the part you want explained.",
      "example": "WDYM by ‘publish the draft’? Where would it appear, and who could see it?",
      "kind": "Shorthand",
      "builder": true
    },
    {
      "id": "59",
      "category": "Chat",
      "term": "WDYT",
      "meaning": "What do you think?",
      "description": "Ask for feedback. Name the decision or trade-off you want the assistant to weigh in on.",
      "example": "I moved the search box to the top. WDYT about how easy it is to find on mobile?",
      "kind": "Shorthand",
      "builder": true
    },
    {
      "id": "60",
      "category": "Chat",
      "term": "LMK",
      "meaning": "Let me know",
      "description": "Ask the assistant to report a finding or flag a condition while doing a task.",
      "example": "Review this draft. LMK if any claims need a source.",
      "kind": "Shorthand",
      "builder": true
    },
    {
      "id": "61",
      "category": "Chat",
      "term": "LGTM",
      "meaning": "Looks good to me",
      "description": "Acknowledge a draft or revision you’re happy with. Add the next step explicitly when you want the assistant to continue.",
      "example": "LGTM. Keep this wording and format the final draft as Markdown.",
      "kind": "Shorthand",
      "builder": true
    },
    {
      "id": "11",
      "category": "Analysis",
      "term": "5W1H",
      "meaning": "Who, What, When, Where, Why, How",
      "description": "Use six questions to organise an incident, brief or plan. Mark answers that the evidence leaves open.",
      "example": "5W1H: Turn these outage notes into an incident brief. Mark unanswered questions as unknown.",
      "kind": "Framework",
      "builder": true
    },
    {
      "id": "12",
      "category": "Analysis",
      "term": "RCA",
      "meaning": "Root Cause Analysis",
      "description": "Investigate what led to a failure. Treat possible causes as hypotheses until the evidence supports them.",
      "example": "RCA: Use these logs to distinguish symptoms from possible causes and suggest one check for each cause.",
      "kind": "Framework",
      "builder": true
    },
    {
      "id": "14",
      "category": "Analysis",
      "term": "SWOT",
      "meaning": "Strengths, Weaknesses, Opportunities, Threats",
      "description": "Organise an assessment around internal strengths and weaknesses and external opportunities and threats.",
      "example": "SWOT: Evaluate this event proposal against the organiser’s resources and the local alternatives. Flag assumptions.",
      "kind": "Framework",
      "builder": true
    },
    {
      "id": "15",
      "category": "Analysis",
      "term": "MECE",
      "meaning": "Mutually Exclusive, Collectively Exhaustive",
      "description": "Group items so the categories avoid overlap and together cover the stated scope.",
      "example": "MECE: Group these feature requests, assign each to one category and flag requests that are hard to place.",
      "kind": "Principle",
      "builder": true
    },
    {
      "id": "25",
      "category": "Coding agents",
      "term": "MRE",
      "meaning": "Minimal Reproducible Example",
      "description": "Reduce a bug to a small, runnable example that still shows the failure.",
      "example": "MRE: Reduce this Python error to one runnable file. Include the input, command, expected result and actual error.",
      "kind": "Practice",
      "builder": true
    },
    {
      "id": "28",
      "category": "Coding agents",
      "term": "TDD",
      "meaning": "Test-Driven Development",
      "description": "Start with a test that fails for the expected reason, make it pass, then refactor as needed.",
      "example": "TDD: Write a failing test for empty input, apply the smallest fix and rerun the relevant tests.",
      "kind": "Practice",
      "builder": true
    },
    {
      "id": "32",
      "category": "Coding agents",
      "term": "E2E",
      "meaning": "End-to-End",
      "description": "Verify a complete user workflow across the components it depends on.",
      "example": "E2E: Test signing in, saving a draft and reopening that draft. Verify the saved content in the final step.",
      "kind": "Practice",
      "builder": true
    },
    {
      "id": "29",
      "category": "Coding agents",
      "term": "DRY",
      "meaning": "Don’t Repeat Yourself",
      "description": "Keep a shared rule in one place when duplicated implementations could drift apart.",
      "example": "DRY: Find duplicated input-validation rules in these modules and suggest one shared implementation that preserves their behaviour.",
      "kind": "Principle",
      "builder": true
    },
    {
      "id": "62",
      "category": "Coding agents",
      "term": "PR",
      "meaning": "Pull Request",
      "description": "A request to review and merge code changes into another branch. Give the assistant the diff and the intended behaviour to review.",
      "example": "Review this PR diff for behaviour changes and missing tests. Refer to the affected file and line for each finding.",
      "kind": "Workflow"
    },
    {
      "id": "63",
      "category": "Coding agents",
      "term": "CI",
      "meaning": "Continuous Integration",
      "description": "Integrate code changes frequently and check them with automated builds and tests.",
      "example": "Use these CI logs to find the first failed check. Show the relevant error and give me a local command to reproduce it.",
      "kind": "Workflow"
    },
    {
      "id": "64",
      "category": "Coding agents",
      "term": "CLI",
      "meaning": "Command-Line Interface",
      "description": "A text interface for running a tool by entering commands in a terminal.",
      "example": "Show me the CLI command to run the tests for this project. Use the package scripts and say which directory to run it from.",
      "kind": "Interface"
    },
    {
      "id": "65",
      "category": "Coding agents",
      "term": "IDE",
      "meaning": "Integrated Development Environment",
      "description": "A workspace that combines code editing with tools such as a debugger and test runner.",
      "example": "I’m debugging this in my IDE. Identify where to set a breakpoint and what variables to inspect when the test fails.",
      "kind": "Interface"
    },
    {
      "id": "26",
      "category": "Coding agents",
      "term": "POC",
      "meaning": "Proof of Concept",
      "description": "A small experiment to find out if an idea is technically feasible.",
      "example": "Define a POC to check whether this library can process our sample file. Include the smallest test and a measurable pass criterion.",
      "kind": "Scope"
    },
    {
      "id": "34",
      "category": "AI tools",
      "term": "LLM",
      "meaning": "Large Language Model",
      "description": "An AI model trained at scale to process and generate language.",
      "example": "Compare two LLMs for summarising long documents. Use my criteria for cost, latency and quality, and identify what I should test.",
      "kind": "AI concept"
    },
    {
      "id": "37",
      "category": "AI tools",
      "term": "MCP",
      "meaning": "Model Context Protocol",
      "description": "A standard that lets AI applications access tools, data and reusable prompts exposed by servers.",
      "example": "Explain which MCP tools a read-only document search needs and what access those tools should have.",
      "kind": "Protocol"
    },
    {
      "id": "36",
      "category": "AI tools",
      "term": "RAG",
      "meaning": "Retrieval-Augmented Generation",
      "description": "Retrieve relevant material from external sources and give it to the model as context when it answers.",
      "example": "Outline a RAG workflow for these internal guides. Require citations for claims and ask the assistant to flag gaps in the retrieved material.",
      "kind": "AI concept"
    },
    {
      "id": "66",
      "category": "AI tools",
      "term": "API",
      "meaning": "Application Programming Interface",
      "description": "A defined way for software to request data or actions from another service or component.",
      "example": "Read this API documentation and show a minimal request with placeholder credentials. Explain how to handle an empty response.",
      "kind": "Integration"
    },
    {
      "id": "42",
      "category": "AI tools",
      "term": "HITL",
      "meaning": "Human-in-the-Loop",
      "description": "A workflow that includes human review or approval at designated steps.",
      "example": "Design a HITL workflow for drafting emails. Show the draft and recipients for human approval before sending.",
      "kind": "Workflow"
    },
    {
      "id": "67",
      "category": "AI tools",
      "term": "SDK",
      "meaning": "Software Development Kit",
      "description": "Libraries and supporting tools that help developers build for a platform or use its API.",
      "example": "Using the Python SDK documentation I shared, write a minimal example with a placeholder API key and basic error handling.",
      "kind": "Integration"
    },
    {
      "id": "68",
      "category": "AI tools",
      "term": "OCR",
      "meaning": "Optical Character Recognition",
      "description": "Extract machine-readable text from an image or scanned document.",
      "example": "Use OCR on this scanned form. Preserve the field labels and mark characters you cannot read as unclear.",
      "kind": "AI task"
    },
    {
      "id": "73",
      "category": "Output formats",
      "term": "Markdown",
      "meaning": "Lightweight text markup (.md)",
      "description": "Format readable text with headings, lists and code blocks. Useful for notes, documentation and README files.",
      "example": "Return Markdown with a heading for each decision, a bullet list of open questions and a table of owners and deadlines.",
      "kind": "Format",
      "builder": true
    },
    {
      "id": "72",
      "category": "Output formats",
      "term": "HTML",
      "meaning": "HyperText Markup Language",
      "description": "Structure content for a web page. Specify whether you want a complete page or a snippet to insert into one.",
      "example": "Return an HTML snippet for the comparison table. Include a caption and column headers so readers can understand the table.",
      "kind": "Format",
      "builder": true
    },
    {
      "id": "69",
      "category": "Output formats",
      "term": "JSON",
      "meaning": "JavaScript Object Notation",
      "description": "A text format for structured objects, arrays and values. Specify the shape you expect if software will parse it.",
      "example": "JSON: Return an array of objects with name and status. Use null for unknown status and return valid JSON without Markdown.",
      "kind": "Format",
      "builder": true
    },
    {
      "id": "70",
      "category": "Output formats",
      "term": "CSV",
      "meaning": "Comma-Separated Values",
      "description": "A text format for tabular data, commonly used to move data between spreadsheets and programs.",
      "example": "CSV: Return columns id, title and status. Include a header, quote fields containing commas and output only CSV.",
      "kind": "Format",
      "builder": true
    },
    {
      "id": "71",
      "category": "Output formats",
      "term": "YAML",
      "meaning": "YAML Ain’t Markup Language",
      "description": "A text format that uses indentation to represent structured data and is commonly used for configuration files.",
      "example": "YAML: Return a configuration with app.name and app.features. Make features a list and output only valid YAML.",
      "kind": "Format",
      "builder": true
    },
    {
      "id": "skill-pstack-poteto-mode",
      "category": "Skills",
      "term": "poteto-mode",
      "meaning": "Choose a workflow for the task",
      "description": "Start a substantial task with pstack. The skill picks a playbook for work such as investigation, implementation or review and selects the skills it needs along the way.",
      "example": "The dashboard loses my filters after a refresh. Pick a workflow, reproduce the issue and verify the fix in the browser.",
      "collection": "pstack",
      "source": "https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md"
    },
    {
      "id": "skill-pstack-in-your-own-words",
      "category": "Skills",
      "term": "in-your-own-words",
      "meaning": "Check what the agent understood",
      "description": "Ask the agent to restate your goal and the problem you’re trying to solve so you can catch misunderstandings before work starts.",
      "example": "Before you change the dashboard, tell me in your own words what I want users to be able to do and what problem that solves.",
      "collection": "pstack",
      "source": "https://github.com/cursor/plugins/blob/main/pstack/skills/in-your-own-words/SKILL.md"
    },
    {
      "id": "skill-pstack-architect",
      "category": "Skills",
      "term": "architect",
      "meaning": "Design the code structure first",
      "description": "Trace the systems a change touches and compare module boundaries, types and interfaces before choosing a design.",
      "example": "Sketch two designs for adding a second data provider. Show the interface, where configuration lives and what each caller needs to know.",
      "collection": "pstack",
      "source": "https://github.com/cursor/plugins/blob/main/pstack/skills/architect/SKILL.md"
    },
    {
      "id": "skill-pstack-interrogate",
      "category": "Skills",
      "term": "interrogate",
      "meaning": "Stress-test a code change",
      "description": "Have multiple reviewers challenge a change or design. Keep findings they can demonstrate and report the evidence for each.",
      "example": "Stress-test this date filter with independent reviewers. Check empty results and dates at the range boundaries. Report any failures you can demonstrate.",
      "collection": "pstack",
      "source": "https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md"
    },
    {
      "id": "skill-pstack-unslop",
      "category": "Skills",
      "term": "unslop",
      "meaning": "Edit generic AI phrasing",
      "description": "Strip filler and formulaic phrasing from a draft while preserving its meaning and matching the intended tone.",
      "example": "Tighten this release note. Keep the facts and my tone, and replace vague claims with concrete changes.",
      "collection": "pstack",
      "source": "https://github.com/cursor/plugins/blob/main/pstack/skills/unslop/SKILL.md"
    },
    {
      "id": "skill-gstack-office-hours",
      "category": "Skills",
      "term": "office-hours",
      "meaning": "Pressure-test a product idea",
      "description": "Challenge how the idea is framed, identify who needs it and turn the discussion into a design brief.",
      "example": "I want to build a maintenance tracker for one campus. Challenge my assumptions about who will use it and sketch the smallest version worth trying.",
      "collection": "gstack",
      "source": "https://github.com/garrytan/gstack/blob/main/office-hours/SKILL.md"
    },
    {
      "id": "skill-gstack-review",
      "category": "Skills",
      "term": "review",
      "meaning": "Review a diff before it lands",
      "description": "Read the diff and nearby code for production failures that the current CI checks could miss.",
      "example": "Review this import refactor. Flag what could go wrong with duplicate rows or two imports running at once, and cite the relevant lines.",
      "collection": "gstack",
      "source": "https://github.com/garrytan/gstack/blob/main/review/SKILL.md"
    },
    {
      "id": "skill-gstack-qa",
      "category": "Skills",
      "term": "qa",
      "meaning": "Test a real user workflow",
      "description": "Exercise a running app through its browser or another real interface. Reproduce failures, fix their cause and rerun the affected checks.",
      "example": "Use the browser on staging to save a draft, refresh the page and reopen it on a narrow screen. Reproduce any failure and verify the fix.",
      "collection": "gstack",
      "source": "https://github.com/garrytan/gstack/blob/main/qa/SKILL.md"
    },
    {
      "id": "skill-gstack-ship",
      "category": "Skills",
      "term": "gstack-ship",
      "meaning": "Open a PR with check results",
      "description": "Run release checks, review the change and open a pull request that records what was verified.",
      "example": "Run the tests, review this branch and open a pull request with the check results and any follow-up work.",
      "collection": "gstack",
      "source": "https://github.com/garrytan/gstack/blob/main/ship/SKILL.md"
    },
    {
      "id": "skill-matt-pocock-grill-me",
      "category": "Skills",
      "term": "grill-me",
      "meaning": "Sharpen a plan through questions",
      "description": "Work through the decisions and assumptions in a plan in order. Resolve each question before moving to the next.",
      "example": "Grill me on my plan for a weekly newsletter. Ask one question at a time and explain what each answer would change.",
      "collection": "Matt Pocock",
      "source": "https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md"
    },
    {
      "id": "skill-matt-pocock-grill-with-docs",
      "category": "Skills",
      "term": "grill-with-docs",
      "meaning": "Sharpen a plan and record decisions",
      "description": "Question a proposed design using the project’s existing language. Record agreed terms in the glossary and significant trade-offs in architecture decision records.",
      "example": "Grill me on adding shared workspaces. Check the existing glossary and document the terms and architecture decisions we agree on.",
      "collection": "Matt Pocock",
      "source": "https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md"
    },
    {
      "id": "skill-matt-pocock-improve-codebase-architecture",
      "category": "Skills",
      "term": "improve-codebase-architecture",
      "meaning": "Find high-value refactors",
      "description": "Survey the codebase for modules that expose too many implementation details. Present refactor options and discuss the one you select.",
      "example": "Find places where callers repeat import rules or need to know internal state. Show two ways to simplify the code and explain how each would help testing.",
      "collection": "Matt Pocock",
      "source": "https://github.com/mattpocock/skills/blob/main/skills/engineering/improve-codebase-architecture/SKILL.md"
    },
    {
      "id": "skill-matt-pocock-tdd",
      "category": "Skills",
      "term": "tdd",
      "meaning": "Build one test-first slice at a time",
      "description": "Write a failing test for observable behaviour. Make that test pass with the smallest change, then clean up as needed before taking on the next behaviour.",
      "example": "Use TDD to add CSV export. Start with a failing test that checks the header row, then make it pass before testing the data rows.",
      "collection": "Matt Pocock",
      "source": "https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md"
    },
    {
      "id": "skill-matt-pocock-handoff",
      "category": "Skills",
      "term": "handoff",
      "meaning": "Hand work to a fresh session",
      "description": "Condense the current conversation into a document another agent can use to continue the work.",
      "example": "Write a handoff for the next session. Include what changed, the decisions we made, the last test results and the next step.",
      "collection": "Matt Pocock",
      "source": "https://github.com/mattpocock/skills/blob/main/skills/productivity/handoff/SKILL.md"
    },
    {
      "id": "skill-superpowers-brainstorming",
      "category": "Skills",
      "term": "brainstorming",
      "meaning": "Align on a design before building",
      "description": "Clarify the goal and constraints, compare approaches and agree on a design before implementation.",
      "example": "Help me design a saved-search feature. Ask what people need from it, then compare saving filters with saving a snapshot of the results.",
      "collection": "Superpowers",
      "source": "https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md"
    },
    {
      "id": "skill-superpowers-systematic-debugging",
      "category": "Skills",
      "term": "systematic-debugging",
      "meaning": "Find the root cause of a bug",
      "description": "Reproduce the failure, trace where the behaviour first diverges and test a hypothesis before proposing a fix.",
      "example": "Find why CSV exports are blank after changing filters. Reproduce it and trace where the rows disappear before proposing a fix.",
      "collection": "Superpowers",
      "source": "https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md"
    },
    {
      "id": "skill-superpowers-writing-plans",
      "category": "Skills",
      "term": "writing-plans",
      "meaning": "Turn a design into implementation steps",
      "description": "Break agreed requirements into small tasks with file paths, concrete changes and checks that verify each step.",
      "example": "Turn the agreed CSV export design into a plan. Identify which files each step touches and give the command that verifies it.",
      "collection": "Superpowers",
      "source": "https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md"
    },
    {
      "id": "skill-superpowers-verification-before-completion",
      "category": "Skills",
      "term": "verification-before-completion",
      "meaning": "Verify before calling the work done",
      "description": "Run the checks that support the completion claim and read the current results before reporting success.",
      "example": "Run the tests and build for this change. Report the exact commands, their results and any checks you could not run.",
      "collection": "Superpowers",
      "source": "https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md"
    },
    {
      "id": "skill-vercel-find-skills",
      "category": "Skills",
      "term": "find-skills",
      "meaning": "Discover a skill for a task",
      "description": "Search the agent-skills ecosystem for a reusable workflow and review the source and installation options.",
      "example": "Find a skill that can help with accessibility reviews. Show the source, what it checks and which agents can use it.",
      "collection": "Vercel",
      "source": "https://github.com/vercel-labs/skills/blob/main/skills/find-skills/SKILL.md"
    }
  ],
  "recipes": [
    {
      "title": "Summarise a report",
      "combo": "BLUF + TL;DR",
      "prompt": "BLUF + TL;DR: Summarise the report below. Start with the main finding, then list the supporting evidence, decisions and uncertainties in up to five bullets.\n\n[Paste report here]",
      "tag": "Productivity"
    },
    {
      "title": "Learn a complex topic",
      "combo": "ELI5",
      "prompt": "ELI5: Explain [topic] using one familiar analogy. Then show a small real example and point out where the analogy stops applying.",
      "tag": "Learning"
    },
    {
      "title": "Investigate an incident",
      "combo": "5W1H + RCA",
      "prompt": "Use 5W1H to summarise this incident. Then do an RCA that separates facts, possible causes and checks. Mark unknowns and rank the next checks by how quickly they could confirm a cause.\n\n[Paste incident notes here]",
      "tag": "Analysis"
    },
    {
      "title": "Assess a strategy",
      "combo": "SWOT",
      "prompt": "Build a SWOT analysis for the proposal below. Connect each point to evidence where available and mark assumptions. Finish with one experiment to test the most important assumption.\n\n[Paste proposal here]",
      "tag": "Strategy"
    },
    {
      "title": "Reproduce and fix a bug",
      "combo": "MRE + TDD",
      "prompt": "Create an MRE for the issue below. Use TDD to test the expected behaviour, make the smallest fix and rerun the relevant tests. Report the commands and results, including any checks you could not run.\n\n[Paste issue or error here]",
      "tag": "Coding"
    },
    {
      "title": "Organise a list of requirements",
      "combo": "MECE",
      "prompt": "Use MECE to group the requirements below. Assign each requirement to one primary category. Present the categories as a table and flag duplicates, overlaps and gaps.\n\n[Paste requirements here]",
      "tag": "Productivity"
    },
    {
      "title": "Review a code change",
      "combo": "PR + CI",
      "prompt": "Review the PR diff and CI results below. Identify likely bugs and test gaps, cite the affected files and lines, and explain the impact. Flag any checks whose results you cannot verify.\n\n[Paste the diff and check results here]",
      "tag": "Coding"
    },
    {
      "title": "Convert a table to structured data",
      "combo": "CSV + JSON",
      "prompt": "Convert the CSV below to a JSON array. Use headers as keys, preserve row order and use null for blank cells. Keep ID fields as strings and return only valid JSON.\n\n[Paste CSV here]",
      "tag": "Data"
    }
  ]
};
