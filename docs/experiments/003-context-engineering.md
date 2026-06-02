# Experiment 003 - Context Engineering with CLAUDE.md

## Objective

Evaluate how repository-level context affects Claude Code's understanding of a project.

The goal is to compare repository analysis results before and after introducing a CLAUDE.md file while keeping the prompt identical.

---

## Hypothesis

Providing explicit architectural rules, coding standards, and project goals through CLAUDE.md will improve Claude's understanding of project intent, team conventions, and future development direction.

---

## Environment

* OS: Windows 11
* Claude Code: v2.1.159
* Model: Claude Sonnet 4.6
* Project: ai-dev-lab
* Backend: NestJS
* Database: PostgreSQL (Docker)
* API Documentation: Swagger

---

## Methodology

### Baseline Analysis (Without CLAUDE.md)

Prompt:

Analyze this repository.

Explain:

1. Architecture overview
2. Folder structure
3. Main modules
4. Strengths
5. Weaknesses
6. Recommended next steps

Provide your analysis as if you were onboarding a new software developer to this project.

Result:

* Repository analysis generated successfully.
* Claude relied entirely on source code and repository structure.

---

### Context Analysis (With CLAUDE.md)

The same prompt was executed again after introducing a CLAUDE.md file containing:

* Project purpose
* Architecture rules
* Feature development workflow
* Git workflow conventions
* Future roadmap

Result:

* Repository analysis generated successfully.
* Claude incorporated information from CLAUDE.md into its reasoning.

---

## Findings

### Improvement #1 - Understanding Project Intent

Without CLAUDE.md:

* Claude primarily described technical implementation.

With CLAUDE.md:

* Claude understood that the repository is an AI Development Lab focused on learning Claude Code, GitHub workflows, and AI-assisted development.

Impact:

* Higher awareness of project goals and learning objectives.

---

### Improvement #2 - Awareness of Team Standards

Without CLAUDE.md:

* Claude recommended DTOs, ValidationPipe, and Repository Pattern based on general NestJS best practices.

With CLAUDE.md:

* Claude explicitly referenced project rules and architectural standards defined by the team.

Impact:

* Recommendations became aligned with repository conventions rather than generic framework guidance.

---

### Improvement #3 - Roadmap Awareness

Without CLAUDE.md:

* Recommendations were generated from repository state only.

With CLAUDE.md:

* Claude referenced future development plans and roadmap items.

Impact:

* Better understanding of project direction.

---

## Issues Observed

Claude still produced several inaccurate statements even after receiving additional context.

Examples:

* Incorrectly reported Swagger as not configured.
* Incorrectly reported ConfigModule as unused.
* Incorrectly reported TypeORM as missing.

These components were already implemented in the project.

Conclusion:
Additional context improves intent understanding but does not eliminate hallucinations or technical inaccuracies.

---

## Evaluation

| Category                     | Without CLAUDE.md | With CLAUDE.md |
| ---------------------------- | ----------------- | -------------- |
| Architecture Understanding   | High              | High           |
| Project Intent Understanding | Low               | High           |
| Team Convention Awareness    | Low               | High           |
| Roadmap Awareness            | Low               | Medium-High    |
| Technical Accuracy           | High              | Medium         |

---

## Key Learning

Context Engineering had a greater impact on Claude's behavior than prompt changes.

Using the exact same prompt produced significantly different outputs once repository-level context was introduced.

The experiment demonstrates that AI coding assistants benefit more from high-quality project context than from increasingly complex prompts.

---

## Recommendation

For team adoption:

1. Maintain a repository-level CLAUDE.md file.
2. Document architecture rules and development standards.
3. Store project goals and roadmap information in repository context files.
4. Always validate Claude's technical conclusions before implementation.

Context should be treated as a first-class asset in AI-assisted development workflows.