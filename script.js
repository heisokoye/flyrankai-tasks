/**
 * Settings form – client-side validation & simulated submit.
 *
 * Public API exposed for testing:
 *   • validateForm()  – runs validation, returns { valid, errors }
 *   • resetErrors()   – clears all inline error messages
 */

(function () {
  'use strict';

  const form        = document.getElementById('settings-form');
  const submitBtn   = document.getElementById('submit-btn');
  const nameInput   = document.getElementById('full-name');
  const emailInput  = document.getElementById('email');

  /* ── Helpers ──────────────────────────────────────── */

  /**
   * Show an inline error for a given input.
   * Adds the `.invalid` class and links the input to the error
   * element via `aria-describedby`.
   */
  function showError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    input.classList.add('invalid');
    input.setAttribute('aria-describedby', errorId);
    errorEl.textContent = message;
  }

  /**
   * Clear the inline error for a given input.
   */
  function clearError(input, errorId) {
    const errorEl = document.getElementById(errorId);
    input.classList.remove('invalid');
    input.removeAttribute('aria-describedby');
    errorEl.textContent = '';
  }

  /* ── Validation ───────────────────────────────────── */

  /**
   * Validate all form fields.
   * @returns {{ valid: boolean, errors: string[] }}
   */
  function validateForm() {
    const errors = [];

    // Full Name – required, min 2 characters
    const nameValue = nameInput.value.trim();
    if (!nameValue) {
      showError(nameInput, 'full-name-error', 'Full name is required.');
      errors.push('full-name');
    } else if (nameValue.length < 2) {
      showError(nameInput, 'full-name-error', 'Name must be at least 2 characters.');
      errors.push('full-name');
    } else {
      clearError(nameInput, 'full-name-error');
    }

    // Email – required, basic format check
    const emailValue = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValue) {
      showError(emailInput, 'email-error', 'Email is required.');
      errors.push('email');
    } else if (!emailPattern.test(emailValue)) {
      showError(emailInput, 'email-error', 'Please enter a valid email address.');
      errors.push('email');
    } else {
      clearError(emailInput, 'email-error');
    }

    return { valid: errors.length === 0, errors };
  }

  /**
   * Clear all error states across the form.
   */
  function resetErrors() {
    clearError(nameInput, 'full-name-error');
    clearError(emailInput, 'email-error');
  }

  /* ── Submit Handler ───────────────────────────────── */

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    resetErrors();

    const result = validateForm();

    if (!result.valid) {
      // Focus the first invalid field for accessibility
      const firstInvalid = document.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Simulate async submit (disable button for 1.5 s)
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving…';

    setTimeout(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Save Settings';
      alert('Settings saved successfully!');
    }, 1500);
  });

  /* ── Expose for testing ───────────────────────────── */
  window.__settingsForm = { validateForm, resetErrors };
})();
