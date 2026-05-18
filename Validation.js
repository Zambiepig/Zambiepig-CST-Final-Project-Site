/* ===================================================
   Devon Smith Jr.
   MOC GYM — validation.js
   Handles: full registration form validation
   =================================================== */

// ---- ARRAYS ----
// Membership types available for validation
var validMembershipTypes = ['bronze', 'silver', 'gold', 'student'];

// Error message storage array
var errorMessages = [];

// Required field IDs with their friendly display names
var requiredFields = [
  { id: 'fullName',         label: 'Full Name' },
  { id: 'age',              label: 'Age' },
  { id: 'email',            label: 'Email Address' },
  { id: 'phone',            label: 'Phone Number' },
  { id: 'emergencyContact', label: 'Emergency Contact Phone' },
  { id: 'membershipType',   label: 'Membership Type' },
  { id: 'fitnessGoals',     label: 'Fitness Goals Description' }
];

// ---- VALIDATION HELPER FUNCTIONS ----

// Function: validate email using regex
function isValidEmail(email) {
  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email.trim());
}

// Function: validate phone number (US format or 10 digits)
function isValidPhone(phone) {
  // Strips non-digit characters first
  var digits = phone.replace(/\D/g, '');
  // Accepts 10-digit US numbers (optionally with country code)
  if (digits.length === 10 || digits.length === 11) {
    return true;
  }
  return false;
}

// Function: validate age is a number within range
function isValidAge(age) {
  var num = parseInt(age, 10);
  if (isNaN(num)) return false;
  if (num < 16 || num > 99) return false;
  return true;
}

// Function: show a field-level error
function showFieldError(fieldId, message) {
  var errEl = document.getElementById('err-' + fieldId);
  var inputEl = document.getElementById(fieldId);

  if (errEl) {
    errEl.textContent = message;
  }
  if (inputEl) {
    inputEl.classList.add('is-invalid');
    inputEl.classList.remove('is-valid');
  }
}

// Function: clear a field-level error and mark valid
function clearFieldError(fieldId) {
  var errEl = document.getElementById('err-' + fieldId);
  var inputEl = document.getElementById(fieldId);

  if (errEl) {
    errEl.textContent = '';
  }
  if (inputEl) {
    inputEl.classList.remove('is-invalid');
    inputEl.classList.add('is-valid');
  }
}

// Function: clear ALL error states
function clearAllErrors() {
  // Loop through required fields and clear each
  for (var i = 0; i < requiredFields.length; i++) {
    var fieldId = requiredFields[i].id;
    var errEl = document.getElementById('err-' + fieldId);
    var inputEl = document.getElementById(fieldId);
    if (errEl) errEl.textContent = '';
    if (inputEl) {
      inputEl.classList.remove('is-invalid');
      inputEl.classList.remove('is-valid');
    }
  }

  // Clear extra field errors
  var extraErrors = ['err-goals', 'err-terms', 'err-healthConfirm'];
  for (var j = 0; j < extraErrors.length; j++) {
    var el = document.getElementById(extraErrors[j]);
    if (el) el.textContent = '';
  }

  // Hide summary
  var summary = document.getElementById('errorSummary');
  if (summary) {
    summary.style.display = 'none';
    summary.innerHTML = '';
  }
}

// Function: display the error summary box
function showErrorSummary(errors) {
  var summary = document.getElementById('errorSummary');
  if (!summary) return;

  var html = '<h4>Please fix the following errors:</h4><ul>';
  // Loop through the errors array to build list
  for (var i = 0; i < errors.length; i++) {
    html += '<li>' + errors[i] + '</li>';
  }
  html += '</ul>';

  summary.innerHTML = html;
  summary.style.display = 'block';
  summary.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ---- MAIN VALIDATION FUNCTION ----
function validateForm() {
  // Reset error array
  errorMessages = [];

  // Clear all previous errors
  clearAllErrors();

  // --- 1. LOOP through required text/select fields ---
  for (var i = 0; i < requiredFields.length; i++) {
    var field = requiredFields[i];
    var el = document.getElementById(field.id);
    if (!el) continue;

    var value = el.value.trim();

    if (value === '' || value === null) {
      showFieldError(field.id, field.label + ' is required.');
      errorMessages.push(field.label + ' is required.');
    }
  }

  // --- 2. SPECIFIC FIELD VALIDATIONS (if/else + switch) ---
  var fullName = document.getElementById('fullName').value.trim();
  var email    = document.getElementById('email').value.trim();
  var phone    = document.getElementById('phone').value.trim();
  var ecPhone  = document.getElementById('emergencyContact').value.trim();
  var age      = document.getElementById('age').value.trim();
  var memType  = document.getElementById('membershipType').value;
  var goalsText = document.getElementById('fitnessGoals').value.trim();

  // Full name: must have at least two words
  if (fullName.length > 0 && fullName.split(' ').filter(function(w) { return w.length > 0; }).length < 2) {
    showFieldError('fullName', 'Please enter your first and last name.');
    errorMessages.push('Full Name must include first and last name.');
  } else if (fullName.length > 0) {
    clearFieldError('fullName');
  }

  // Email validation
  if (email.length > 0) {
    if (!isValidEmail(email)) {
      showFieldError('email', 'Please enter a valid email address (e.g. name@domain.com).');
      errorMessages.push('Email Address is not in a valid format.');
    } else {
      clearFieldError('email');
    }
  }

  // Phone validation
  if (phone.length > 0) {
    if (!isValidPhone(phone)) {
      showFieldError('phone', 'Please enter a valid 10-digit phone number.');
      errorMessages.push('Phone Number must be a valid 10-digit number.');
    } else {
      clearFieldError('phone');
    }
  }

  // Emergency contact phone
  if (ecPhone.length > 0) {
    if (!isValidPhone(ecPhone)) {
      showFieldError('emergencyContact', 'Please enter a valid 10-digit phone number.');
      errorMessages.push('Emergency Contact Phone must be a valid 10-digit number.');
    } else {
      clearFieldError('emergencyContact');
    }
  }

  // Age validation using if/else
  if (age.length > 0) {
    if (!isValidAge(age)) {
      showFieldError('age', 'Age must be between 16 and 99.');
      errorMessages.push('Age must be a number between 16 and 99.');
    } else {
      clearFieldError('age');
    }
  }

  // Membership type validation using SWITCH statement
  if (memType !== '') {
    var membershipValid = false;
    switch (memType) {
      case 'bronze':
      case 'silver':
      case 'gold':
        membershipValid = true;
        break;
      case 'student':
        membershipValid = true;
        // Student-specific note — add informational class
        var memEl = document.getElementById('membershipType');
        if (memEl) memEl.title = 'Student ID will be required at check-in.';
        break;
      default:
        membershipValid = false;
    }

    if (membershipValid) {
      clearFieldError('membershipType');
    } else {
      showFieldError('membershipType', 'Please select a valid membership plan.');
      errorMessages.push('Please select a valid Membership Type.');
    }
  }


  // --- 3. CHECKBOX GROUP: at least one goal selected ---
  var goalCheckboxes = document.querySelectorAll('input[name="goals"]:checked');
  if (goalCheckboxes.length === 0) {
    var goalsErrEl = document.getElementById('err-goals');
    if (goalsErrEl) goalsErrEl.textContent = 'Please select at least one fitness goal.';
    errorMessages.push('Please select at least one Fitness Goal.');
  }

  // --- 4. TERMS checkboxes ---
  var termsCheckbox = document.getElementById('terms');
  var healthCheckbox = document.getElementById('healthConfirm');

  if (!termsCheckbox.checked) {
    var termsErr = document.getElementById('err-terms');
    if (termsErr) termsErr.textContent = 'You must agree to the membership terms.';
    errorMessages.push('You must agree to the membership terms and conditions.');
  }

  if (!healthCheckbox.checked) {
    var healthErr = document.getElementById('err-healthConfirm');
    if (healthErr) healthErr.textContent = 'You must confirm your health status.';
    errorMessages.push('You must confirm your health status before registering.');
  }

  // --- RESULT: show summary or proceed ---
  if (errorMessages.length > 0) {
    showErrorSummary(errorMessages);
    return false;
  }

  return true;
}

// ---- REAL-TIME CHARACTER COUNT for textarea ----
function initCharCount() {
  var textarea = document.getElementById('fitnessGoals');
  var counter  = document.getElementById('charCount');
  if (!textarea || !counter) return;

  textarea.addEventListener('input', function() {
    var len = textarea.value.length;
    counter.textContent = len + ' / 50 characters minimum';

    if (len < 50) {
      counter.style.color = 'rgba(245,245,240,0.5)';
    } else {
      counter.style.color = '#2ecc71';
    }
  });
}

// ---- PLAN PILL CLICK → auto-select membership dropdown ----
function initPlanPillClicks() {
  var pills = document.querySelectorAll('.plan-pill[data-plan]');
  var select = document.getElementById('membershipType');
  if (!select) return;

  for (var i = 0; i < pills.length; i++) {
    pills[i].addEventListener('click', function() {
      var plan = this.getAttribute('data-plan');
      select.value = plan;
      // Visual feedback
      var allPills = document.querySelectorAll('.plan-pill');
      for (var j = 0; j < allPills.length; j++) {
        allPills[j].style.borderColor = '';
      }
      this.style.borderColor = 'var(--red)';
      clearFieldError('membershipType');
      // Scroll to form
      document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    });
  }
}

// ---- FORM SUBMIT HANDLER ----
function initFormSubmission() {
  var form = document.getElementById('registrationForm');
  var clearBtn = document.getElementById('clearBtn');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    var isValid = validateForm();

    if (isValid) {
      // Simulate async submission
      var submitBtn = document.getElementById('submitBtn');
      var submitText = document.getElementById('submitText');
      var submitLoader = document.getElementById('submitLoader');

      submitBtn.disabled = true;
      if (submitText)  submitText.style.display = 'none';
      if (submitLoader) submitLoader.style.display = 'inline';

      // Simulate network delay with setTimeout
      setTimeout(function() {
        var nameVal = document.getElementById('fullName').value.trim();
        var firstName = nameVal.split(' ')[0];

        // Show success message
        form.style.display = 'none';
        var successMsg = document.getElementById('successMessage');
        var successName = document.getElementById('successName');

        if (successName) {
          successName.textContent = 'Welcome, ' + firstName + '! Your registration is confirmed.';
        }
        if (successMsg) {
          successMsg.style.display = 'block';
          successMsg.scrollIntoView({ behavior: 'smooth' });
        }
      }, 1600);
    }
  });

  // Clear form button
  if (clearBtn) {
    clearBtn.addEventListener('click', function() {
      if (confirm('Clear all form data?')) {
        form.reset();
        clearAllErrors();
        var counter = document.getElementById('charCount');
        if (counter) counter.textContent = '0 / 50 characters minimum';
      }
    });
  }
}

// ---- INLINE VALIDATION: blur events for immediate feedback ----
function initInlineValidation() {
  var emailEl = document.getElementById('email');
  var phoneEl = document.getElementById('phone');
  var ecEl    = document.getElementById('emergencyContact');
  var ageEl   = document.getElementById('age');

  if (emailEl) {
    emailEl.addEventListener('blur', function() {
      var val = this.value.trim();
      if (val && !isValidEmail(val)) {
        showFieldError('email', 'Invalid email format.');
      } else if (val) {
        clearFieldError('email');
      }
    });
  }

  if (phoneEl) {
    phoneEl.addEventListener('blur', function() {
      var val = this.value.trim();
      if (val && !isValidPhone(val)) {
        showFieldError('phone', 'Must be a valid 10-digit number.');
      } else if (val) {
        clearFieldError('phone');
      }
    });
  }

  if (ecEl) {
    ecEl.addEventListener('blur', function() {
      var val = this.value.trim();
      if (val && !isValidPhone(val)) {
        showFieldError('emergencyContact', 'Must be a valid 10-digit number.');
      } else if (val) {
        clearFieldError('emergencyContact');
      }
    });
  }

  if (ageEl) {
    ageEl.addEventListener('blur', function() {
      var val = this.value.trim();
      if (val && !isValidAge(val)) {
        showFieldError('age', 'Age must be 16–99.');
      } else if (val) {
        clearFieldError('age');
      }
    });
  }
}

// ---- SET MIN DATE on start date field ----
function initStartDateMin() {
  var dateEl = document.getElementById('startDate');
  if (!dateEl) return;
  var today = new Date().toISOString().split('T')[0];
  dateEl.setAttribute('min', today);
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', function() {
  initCharCount();
  initPlanPillClicks();
  initFormSubmission();
  initInlineValidation();
  initStartDateMin();
});