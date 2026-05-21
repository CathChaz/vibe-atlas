# 03 — Audit

## 1. Race Conditions

If a user clicks multiple moods quickly, multiple fetch calls can overlap.
This can lead to older responses overwriting newer ones.

## Fix idea:

Use a request tracking system or abort controller.

---

## 2. API Limit / Failure

Picsum is reliable, but real APIs can fail or rate limit.

Current handling:

- error state is shown
- retry button reloads

---

## 3. Accessibility

- Images should have meaningful alt text
- Buttons should have clear labels

---

## 4. Performance

- Re-renders happen on every mood change
- Currently lightweight, but could scale with memoization

---

## 5. UI Loading State

Skeleton loading improves perceived performance and prevents blank screens.
