---
name: data-validation-sanitization
description: Clean, validate, and sanitize all user inputs before processing or storing. Makes app production-ready.
---

# Data Validation & Sanitization Skill

## Purpose
Prevent invalid, unsafe, or malformed data from entering the system.

---

# Step 1: Required Field Check

Always validate:

- Name
- Age
- Date
- Phone
- Email
- Dosage (if medical app)

```js
function isRequired(value) {
  return value && value.trim() !== "";
}