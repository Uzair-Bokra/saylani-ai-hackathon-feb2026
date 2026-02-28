---
name: role-based-thinking
description: Apply structured role-based access logic in any SaaS app. Use when building dashboards, admin panels, or permission-based systems.
---

# Role-Based Thinking Skill

## Purpose
Ensure the application always answers three core questions:

1. Who is logged in?
2. What can they see?
3. What actions are allowed?

This skill enforces clean separation between roles, visibility, and permissions.

---

# Step 1: Identify the Logged-In User

Always retrieve:

- User ID
- Role
- Account status (active, suspended, trial, etc.)
- Organization or team (if multi-tenant SaaS)

### Example (Firebase-style logic)

```js
const user = {
  uid: "abc123",
  role: "admin", // admin, manager, user, guest
  status: "active"
};