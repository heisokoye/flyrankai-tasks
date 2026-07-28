/**
 * FlyRankai Tasks — Settings Form Validation
 *
 * Modular, accessible form validation with real-time feedback,
 * password strength metering, and toast notifications.
 */

/* ──────────────────────────────────────────────
   Validation Rules
   ────────────────────────────────────────────── */

const VALIDATORS = {
  firstName: {
    required: true,
    minLength: 2,
    maxLength: 50,
    pattern: /^[a-zA-ZÀ-ÿ\s'-]+$/,
    messages: {
      required: 'First name is required.',
      minLength: 'Must be at least 2 characters.',
      maxLength: 'Must be 50 characters or fewer.',
      pattern: 'Only letters, spaces, hyphens, and apostrophes are allowed.',
    },
  },

  lastName: {
    required: true,
    minLength: 2,
    maxLength: 50,
    pattern: /^[a-zA-ZÀ-ÿ\s'-]+$/,
    messages: {
      required: 'Last name is required.',
      minLength: 'Must be at least 2 characters.',
      maxLength: 'Must be 50 characters or fewer.',
      pattern: 'Only letters, spaces, hyphens, and apostrophes are allowed.',
    },
  },

  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    messages: {
      required: 'Email address is required.',
      pattern: 'Please enter a valid email address.',
    },
  },

  username: {
    required: true,
    minLength: 3,
    maxLength: 30,
    pattern: /^[a-zA-Z0-9_]+$/,
    messages: {
      required: 'Username is required.',
      minLength: 'Must be at least 3 characters.',
      maxLength: 'Must be 30 characters or fewer.',
      pattern: 'Only letters, numbers, and underscores are allowed.',
    },
  },

  bio: {
    required: false,
    maxLength: 200,
    messages: {
      maxLength: 'Bio must be 200 characters or fewer.',
    },
  },

  timezone: {
    required: true,
    messages: {
      required: 'Please select a timezone.',
    },
  },

  newPassword: {
    required: false,
    minLength: 8,
    custom: (value, formData) => {
      if (!value) return null;
      if (!/[A-Z]/.test(value)) return 'Must include at least one uppercase letter.';
      if (!/[a-z]/.test(value)) return 'Must include at least one lowercase letter.';
      if (!/[0-9]/.test(value)) return 'Must include at least one number.';
      return null;
    },
    messages: {
      minLength: 'Password must be at least 8 characters.',
    },
  },

  currentPassword: {
    required: false,
    custom: (value, formData) => {
      const newPw = formData.get('newPassword') || '';
      if (newPw && !value) return 'Enter your current password to set a new one.';
      return null;
    },
    messages: {},
  },

  confirmPassword: {
    required: false,
    custom: (value, formData) => {
      const newPw = formData.get('newPassword') || '';
      if (newPw && !value) return 'Please confirm your new password.';
      if (newPw && value !== newPw) return 'Passwords do not match.';
      return null;
    },
    messages: {},
  },
};


/* ──────────────────────────────────────────────
   DOM References
   ────────────────────────────────────────────── */

const form = document.getElementById('settings-form');
const btnSave = document.getElementById('btn-save');
const btnReset = document.getElementById('btn-reset');
const toast = document.getElementById('toast');


/* ──────────────────────────────────────────────
   Utility Helpers
   ────────────────────────────────────────────── */

/**
 * Convert camelCase field name to kebab-case element ID.
 * e.g. "firstName" → "first-name"
 */
const toKebab = (str) =>
  str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();

/**
 * Validate a single field and return the first error message (or null).
 */
const validateField = (name, value, formData) => {
  const rules = VALIDATORS[name];
  if (!rules) return null;

  const trimmed = value.trim();

  if (rules.required && !trimmed) return rules.messages.required;
  if (!rules.required && !trimmed) return null;

  if (rules.minLength && trimmed.length < rules.minLength)
    return rules.messages.minLength;

  if (rules.maxLength && trimmed.length > rules.maxLength)
    return rules.messages.maxLength;

  if (rules.pattern && !rules.pattern.test(trimmed))
    return rules.messages.pattern;

  if (rules.custom) {
    const customError = rules.custom(trimmed, formData);
    if (customError) return customError;
  }

  return null;
};


/* ──────────────────────────────────────────────
   UI Feedback
   ────────────────────────────────────────────── */

/**
 * Show or clear the error/success state for a field.
 */
const setFieldState = (name, errorMsg) => {
  const id = toKebab(name);
  const input = document.getElementById(id);
  const errorEl = document.getElementById(`${id}-error`);

  if (!input) return;

  if (errorMsg) {
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    input.setAttribute('aria-invalid', 'true');
    if (errorEl) {
      errorEl.textContent = errorMsg;
      errorEl.classList.add('is-visible');
    }
  } else {
    input.classList.remove('is-invalid');
    input.setAttribute('aria-invalid', 'false');
    // Only mark valid if the field has a value
    if (input.value.trim()) {
      input.classList.add('is-valid');
    } else {
      input.classList.remove('is-valid');
    }
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('is-visible');
    }
  }
};


/* ──────────────────────────────────────────────
   Password Strength Meter
   ────────────────────────────────────────────── */

const strengthMeter = document.getElementById('password-strength');
const strengthFill = document.getElementById('password-strength-fill');
const strengthLabel = document.getElementById('password-strength-label');

const STRENGTH_LEVELS = [
  { max: 1, label: 'Weak',   color: 'var(--clr-strength-weak)',   width: '25%' },
  { max: 2, label: 'Fair',   color: 'var(--clr-strength-fair)',   width: '50%' },
  { max: 3, label: 'Good',   color: 'var(--clr-strength-good)',   width: '75%' },
  { max: 5, label: 'Strong', color: 'var(--clr-strength-strong)', width: '100%' },
];

const calcPasswordStrength = (password) => {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;
  return score;
};

const updateStrengthMeter = (password) => {
  if (!password) {
    strengthMeter.hidden = true;
    return;
  }

  strengthMeter.hidden = false;
  const score = calcPasswordStrength(password);
  const level = STRENGTH_LEVELS.find((l) => score <= l.max) || STRENGTH_LEVELS[STRENGTH_LEVELS.length - 1];

  strengthFill.style.width = level.width;
  strengthFill.style.background = level.color;
  strengthLabel.textContent = level.label;
  strengthLabel.style.color = level.color;
};


/* ──────────────────────────────────────────────
   Bio Character Counter
   ────────────────────────────────────────────── */

const bioField = document.getElementById('bio');
const bioCounter = document.getElementById('bio-char-count');

const updateBioCounter = () => {
  const len = bioField.value.length;
  const max = 200;
  bioCounter.textContent = `${len} / ${max}`;

  bioCounter.classList.toggle('is-near-limit', len >= max * 0.8 && len < max);
  bioCounter.classList.toggle('is-at-limit', len >= max);
};


/* ──────────────────────────────────────────────
   Password Visibility Toggle
   ────────────────────────────────────────────── */

document.querySelectorAll('.password-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const input = document.getElementById(targetId);
    if (!input) return;

    const isVisible = input.type === 'text';
    input.type = isVisible ? 'password' : 'text';

    const openIcon = btn.querySelector('.eye-open');
    const closedIcon = btn.querySelector('.eye-closed');
    openIcon.style.display = isVisible ? '' : 'none';
    closedIcon.style.display = isVisible ? 'none' : '';
    btn.setAttribute('aria-label', isVisible ? 'Show password' : 'Hide password');
  });
});


/* ──────────────────────────────────────────────
   Toast Notification
   ────────────────────────────────────────────── */

let toastTimer = null;

const showToast = (message, type = 'success') => {
  clearTimeout(toastTimer);

  const iconMap = {
    success: '✓',
    error: '✕',
  };

  toast.querySelector('.toast__icon').textContent = iconMap[type] || '';
  toast.querySelector('.toast__message').textContent = message;
  toast.className = `toast toast--${type}`;
  toast.hidden = false;

  // Force reflow for transition
  void toast.offsetHeight;
  toast.classList.add('is-visible');

  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
    setTimeout(() => {
      toast.hidden = true;
    }, 400);
  }, 4000);
};


/* ──────────────────────────────────────────────
   Real-time Validation (blur + input)
   ────────────────────────────────────────────── */

// Track which fields have been "touched" (blurred) for progressive validation
const touchedFields = new Set();

const validatedInputs = form.querySelectorAll(
  'input[name], textarea[name], select[name]'
);

validatedInputs.forEach((input) => {
  // Validate on blur (first interaction)
  input.addEventListener('blur', () => {
    const name = input.name;
    touchedFields.add(name);
    const formData = new FormData(form);
    const error = validateField(name, input.value, formData);
    setFieldState(name, error);
  });

  // Re-validate on input only if the field has already been touched
  input.addEventListener('input', () => {
    const name = input.name;
    if (name === 'newPassword') updateStrengthMeter(input.value);
    if (name === 'bio') updateBioCounter();

    if (touchedFields.has(name)) {
      const formData = new FormData(form);
      const error = validateField(name, input.value, formData);
      setFieldState(name, error);
    }

    // Cross-validate confirm password when new password changes
    if (name === 'newPassword' && touchedFields.has('confirmPassword')) {
      const confirmInput = document.getElementById('confirm-password');
      const formData = new FormData(form);
      const confirmError = validateField('confirmPassword', confirmInput.value, formData);
      setFieldState('confirmPassword', confirmError);
    }
  });
});


/* ──────────────────────────────────────────────
   Form Submission
   ────────────────────────────────────────────── */

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  let hasErrors = false;
  let firstErrorField = null;

  // Validate all fields
  for (const [name] of Object.entries(VALIDATORS)) {
    const input = document.getElementById(toKebab(name));
    if (!input) continue;

    touchedFields.add(name);
    const error = validateField(name, input.value, formData);
    setFieldState(name, error);

    if (error) {
      hasErrors = true;
      if (!firstErrorField) firstErrorField = input;
    }
  }

  if (hasErrors) {
    // Focus and scroll to first error
    firstErrorField?.focus();
    firstErrorField?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Please fix the errors above.', 'error');
    return;
  }

  // Show loading state
  btnSave.disabled = true;
  btnSave.querySelector('.btn__text').textContent = 'Saving…';
  btnSave.querySelector('.btn__loader').hidden = false;

  // Simulate async save (replace with real API call)
  await new Promise((resolve) => setTimeout(resolve, 1200));

  // Collect form data
  const settings = Object.fromEntries(formData.entries());

  // Checkboxes need manual handling (unchecked = absent)
  settings.emailNotifications = formData.has('emailNotifications');
  settings.pushNotifications = formData.has('pushNotifications');
  settings.weeklyDigest = formData.has('weeklyDigest');

  // Remove password fields from logged data
  delete settings.currentPassword;
  delete settings.newPassword;
  delete settings.confirmPassword;

  console.log('[FlyRankai Settings] Saved:', settings);

  // Reset loading state
  btnSave.disabled = false;
  btnSave.querySelector('.btn__text').textContent = 'Save Settings';
  btnSave.querySelector('.btn__loader').hidden = true;

  showToast('Settings saved successfully!', 'success');
});


/* ──────────────────────────────────────────────
   Reset Button
   ────────────────────────────────────────────── */

btnReset.addEventListener('click', () => {
  form.reset();
  touchedFields.clear();

  // Clear all validation states
  form.querySelectorAll('.form-input').forEach((input) => {
    input.classList.remove('is-invalid', 'is-valid');
    input.setAttribute('aria-invalid', 'false');
  });

  form.querySelectorAll('.form-error').forEach((el) => {
    el.textContent = '';
    el.classList.remove('is-visible');
  });

  // Reset secondary UI
  updateBioCounter();
  updateStrengthMeter('');
  showToast('Changes have been reset.', 'success');
});
