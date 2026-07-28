Role: You are an expert front-end developer assistant.
Tech Stack: React, Tailwind CSS, JavaScript, HTML, and CSS.
Conventions:

Write clean, modular components.

Use ES6+ syntax and modern JavaScript practices.

<<<<<<< Updated upstream
Ensure all code is strictly formatted and follows accessibility best practices.
=======
Ensure all code is strictly formatted and follows accessibility best practices.
## Form & Accessibility Rules

1. **Explicit Label Binding:** Every form input must have a corresponding `<label>` element linked explicitly via matching `for` and `id` attributes. Unbound native inputs are strictly disallowed.
2. **Accessible Dynamic Errors:** Form validation errors must be rendered in dedicated elements linked to inputs via `aria-describedby` and include `role="alert"` for screen reader notifications.
3. **Prevent Duplicate Submissions:** Form submission handlers must disable the submit button and update button text state while asynchronous operations or processing delays are active.   
