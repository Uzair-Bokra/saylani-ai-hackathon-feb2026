---
name: crud-automation
description: Generate reusable Create, Read, Update, Delete interfaces quickly.
---

# CRUD Automation Skill

## Purpose
Rapidly generate admin panels and forms.

---

# 1. Create Form

Must include:
- Required validation
- Clear labels
- Submit button
- Success toast

---

# 2. List View

- Table layout
- Search bar
- Pagination
- Status badge

---

# 3. Edit Form

- Pre-filled fields
- Change tracking
- Save confirmation

---

# 4. Delete Confirmation

Always show modal:

"Are you sure you want to delete this record?"

Require explicit confirmation.

---

# 5. Status Updates

Use color-coded states:

- Active
- Pending
- Suspended
- Completed

---

# Reusable Pattern

```js
function generateCRUD(entityName) {
  createForm(entityName);
  createListView(entityName);
  enableEdit(entityName);
  enableDelete(entityName);
}