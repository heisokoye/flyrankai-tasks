# FE-03: AI-Assisted Workflow Comparison

## Overview
This drill compares two distinct prompting strategies for building a user settings form with validation using semantic HTML, CSS, and vanilla JavaScript. Round 1 evaluated a minimal, vague single-line prompt, while Round 2 evaluated a structured, highly constrained prompt specifying accessibility, validation rules, UI states, and verification steps.

## Round 1 vs. Round 2 Comparison

### 1. Structure & Correctness
- **Round 1 (Vague):** The AI produced a generic HTML form without clear structural context. It missed edge cases such as minimum character length checks and relied solely on basic native browser tooltips instead of custom inline error handling.
- **Round 2 (Precise):** The AI generated a modular setup split cleanly across `index.html`, `style.css`, and `script.js`. It implemented explicit JavaScript validation for all criteria (minimum 2 characters for Full Name, valid email pattern, and checkbox toggle) and rendered custom inline error elements below each input.

### 2. Accessibility & Edge Cases
- **Round 1:** Accessibility was mostly ignored. Labels lacked explicit `for` attributes matching input `id`s, and invalid states provided no feedback to screen readers.
- **Round 2:** Explicit `<label for="...">` associations were created for every control. When validation failed, error containers were dynamically linked to corresponding inputs via `aria-describedby` and given `role="alert"` for accessibility.

### 3. Review Effort & Caught AI Mistakes
- **Caught AI Mistake:** In Round 1, the vague prompt caused the AI to make wild assumptions about project setup, failing to create accessible label links or manage submit button loading states. It allowed rapid duplicate form submissions while simulating network requests.
- **Review Effort:** Drafting the detailed prompt in Round 2 required an extra minute upfront, but downstream review time dropped significantly. Code generated in Round 2 was production-ready immediately, whereas Round 1 required manual refactoring for accessibility, error styling, and submit state safety.

## Conclusion
Directing AI with explicit constraints, semantic guidelines, and verification loops yields deterministic, production-ready code. Relying on vague prompts increases overall debugging time and introduces silent accessibility and state management bugs. 