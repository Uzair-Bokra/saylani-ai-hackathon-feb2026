
---

## Skill 5: Clinical Safety Guardrails Skill

```md
---
name: clinical-safety-guardrails
description: Add safety disclaimers, block unsafe medical claims, and enforce cautious language.
---

# Clinical Safety Guardrails Skill

## Purpose
Prevent unsafe AI behavior in medical contexts.

---

# 1. Automatic Disclaimer

Always append:

"This information is AI-generated and not a substitute for professional medical advice. Please consult a licensed doctor."

---

# 2. Block Absolute Claims

Never allow:
- "You definitely have"
- "This will cure"
- "No risk"

Replace with:
- "May indicate"
- "Could suggest"
- "Often used for"

---

# 3. Emergency Detection

If symptoms include:
- Chest pain
- Severe bleeding
- Breathing difficulty

Immediately output:

"Seek emergency medical care immediately."

---

# 4. Avoid High-Risk Dosage Precision

Do not:
- Calculate pediatric dosages
- Provide weight-based injections

Redirect to physician.

---

# Outcome

- Professional tone
- Reduced liability
- Shows maturity to judges