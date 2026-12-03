---
title: Qurany
type: Graduation project
year: 2026
order: 2
summary: A Flutter app for Quran recitation practice with real-time feedback, memorization plans, bookmarks, and progress tracking.
focus:
  software: Designed the backend architecture and built the server-side speech recognition and text alignment pipeline.
  qa: Authored 99 automated tests across the backend and Flutter app, covering text normalization, alignment, and UI behavior.
tags: [Flutter, FastAPI, Python, Faster-Whisper, pytest]
cover: qurany-home.webp
coverAlt: Qurany home screen with reading progress and prayer times
gallery:
  - { file: qurany-modes.webp, caption: "Choose a guided plan or free recitation practice" }
  - { file: qurany-plan.webp, caption: "Follow a memorization plan day by day" }
  - { file: qurany-index.webp, caption: "Browse and search the surah index" }
  - { file: qurany-stats.webp, caption: "Review practice activity and recitation statistics" }
  - { file: qurany-schedule.webp, caption: "Create a recitation schedule" }
  - { file: qurany-bookmarks.webp, caption: "Return to a bookmarked page" }
github: https://github.com/Eruffy/Qurany_Mobile_APP
metrics:
  - { value: "~0.15 s", label: On-device matching latency }
  - { value: "98 / 99", label: Automated tests passed }
---

## Software engineering

I co-developed Qurany in a five-person team. I designed the backend architecture, database model, and versioned FastAPI endpoints for accounts, bookmarks, recitation history, and progress. The recitation workflow combines on-device word matching with server-side speech recognition and sequence alignment.

## Quality engineering

I authored 61 backend pytest cases and 38 Flutter widget and unit tests. The suite checked Arabic text normalization, alignment, and UI rendering. In the reported run, 98 of 99 tests passed. I also evaluated word recognition for two recitation traditions, measuring 91.2% for Hafs and 88.4% for Bazzi.

