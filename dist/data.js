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
