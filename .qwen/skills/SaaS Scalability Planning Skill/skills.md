
---

## Skill 4: SaaS Scalability Planning Skill

```md
---
name: saas-scalability-planning
description: Design SaaS systems with multi-tenant thinking, subscription tiers, and feature gating.
---

# SaaS Scalability Planning Skill

## Purpose
Think beyond MVP. Build like a real SaaS.

---

# 1. Multi-Tenant Architecture

Each user belongs to:

- Organization ID
- Role
- Subscription tier

```js
const user = {
  uid: "123",
  orgId: "hospital_45",
  role: "admin",
  tier: "pro"
};