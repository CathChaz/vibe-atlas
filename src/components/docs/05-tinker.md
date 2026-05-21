# 05 — Tinker Test

## Experiment

The mood button is clicked multiple times rapidly to trigger multiple fetch calls.

## Prediction

Each click triggers a new fetch, and responses may overlap.

## Result

- Multiple requests were fired
- Latest response usually overwrites previous ones
- No cancellation logic exists

## Insight

This confirms a race condition risk in async state updates.

## Conclusion

The app works correctly but does not prevent overlapping async requests.
