# 01 — Explanation (ELI7)

The Vibe Atlas is a simple mood-based image explorer.

The user clicks a mood like calm, loud, warm, lonely, or bright, and the app shows 5 images that match that feeling.

## How it works

1. User selects a mood button
2. The app fetches 5 images based on that mood
3. While images are loading, skeleton placeholders appear
4. If loading fails, an error message is shown
5. When successful, images are displayed in a grid

## Key idea

The app connects user emotion (mood) to visual output (images) using React state and asynchronous fetching logic.
