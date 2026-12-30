# Know Your Grade

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/lecture-dark.png">
  <img src="screenshots/lecture-light.png" alt="Know Your Grade's lecture page, with fields for quiz, task and exam scores">
</picture>

This is a grade calculator for students of the University of Cabuyao, built with HTML, CSS and JavaScript. You enter your scores, and it estimates your grade and tells you if you passed.

You can use it at https://jioperey.github.io/know-your-grade/

This is a student project. It is not an official website of the university, and the results are only estimates.

## Why I built it

I found our university's grading system confusing, so I built a calculator around it.

## How it computes your grade

There are four pages, one for each kind of grade.

| Page | Formula |
|---|---|
| Lecture | 50% exam, 20% quizzes, 20% assessment task, 10% participation |
| Laboratory | 60% exam, 40% laboratory quizzes |
| Term | 60% lecture grade, 40% laboratory grade |
| Semestral | 30% prelim, 30% midterm, 40% finals |

For example, a lecture grade of 85 and a laboratory grade of 90 give a term grade of 87, which is a 1.75.

Every result comes with a breakdown of how much each part added, the point grade from 1.00 to 5.00, and the university's grading table. The passing grade is 60.

## What else it does

- It catches wrong entries, such as an empty field, a negative score, or a score higher than the maximum. The message tells you which entry to fix.
- It has a light and a dark theme. It follows your device at first, then remembers the one you picked.
- The sidebar adjusts to the size of your screen, and you can close it with the Escape key.

## How to run it

There is nothing to install. Download or clone the repo, then open `index.html` in your browser.

```
git clone https://github.com/JioPerey/know-your-grade.git
```
