# 02 — Principles Spotting

## 1. Separation of Concerns

- App.tsx handles state and coordination
- useVibeImages handles data fetching
- Components handle UI only

## 2. State Management

React useState manages:

- mood
- images
- loading state
- error state

## 3. Side Effects

Fetching images is a side effect handled inside a custom hook.

## 4. Immutability

State updates replace old values instead of mutating them.

## 5. Derived UI State

UI changes based on state:

- loading → skeleton UI
- error → error UI
- success → image grid

## 6. Reusability

Components like ImageCard and MoodButtons are reusable and independent.
