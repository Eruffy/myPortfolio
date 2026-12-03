---
title: Educational Website & Exam System
type: Freelance development
year: 2026
order: 1
summary: An Arabic-language physics and chemistry platform with interactive exams, full answer review, and student progress tracking.
focus:
  software: Built and deployed a full-stack platform serving 50+ active users across physics and chemistry.
tags: [PHP, MySQL, JavaScript, Docker, MathJax]
cover: exam-home.webp
coverAlt: Arabic home page for the physics and chemistry exam platform
gallery:
  - { file: exam-lessons.webp, caption: "Choose a physics lesson and exam format" }
  - { file: exam-results.webp, caption: "See an exam result and a breakdown of answers" }
  - { file: exam-progress.webp, caption: "Track exam history and performance over time" }
github: https://github.com/Eruffy/Educational-website---Exam-system
youtube: 0mkqvs3jEnE
metrics:
  - { value: "50+", label: Active users }
  - { value: "40+", label: Exams }
  - { value: "10,000+", label: Questions }
---

## What I built

I built and deployed a full-stack exam platform for a private education client. Students can choose a subject and lesson, take an exam, then revisit the full exam with their submitted answers. A progress dashboard brings exam history and performance together.

## Engineering decisions

I implemented custom routing and used static JSON for a question bank of more than 10,000 questions, with question loads measured at under 50 ms. I used MathJax to render scientific notation within the exams and packaged the application with Docker for deployment to Railway.

