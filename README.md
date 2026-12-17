# NEXORA — The Future of Learning | نيكسورا

A free, bilingual (Arabic-first / English) educational platform for students, teachers, parents and administrators. Static site: HTML, CSS and vanilla JavaScript, no build step, no backend, no paid services.

**Live:** https://zinkbn.github.io/nexora/

## What it does

- **Four account types** — student, teacher, parent, administrator, each with its own navigation and views. Pages belonging to another role are refused.
- **Two themes** — Futuristic Blue (default) and Luxury Black & Gold. The switcher repaints every dashboard, card, chart, form and dialog, and the choice is saved per user.
- **Arabic and English** — Arabic is the default with full RTL; switching to English flips the whole interface to LTR and translates every string.
- **Student dashboard** — focus minutes, lessons completed, quiz average, day streak, today's tasks, upcoming exams, recent lessons, weekly chart, level/XP, badges and rule-based recommendations. Every number is computed from that user's saved rows.
- **Quiz engine** — timed tests, instant grading, an explanation per answer, saved attempts, XP and badges. Results feed the analytics immediately.
- **Smart study planner** — weekly timetable, tasks with priorities, exam calendar with countdowns, a real 25/5 focus timer that saves completed sessions, and study goals.
- **Academy** — full courses built from modules, each module holding text and video lessons, with per-lesson completion and course progress. Video lessons render a real player when a video URL is set; until one is, the lesson shows a labelled placeholder instead of a fake video.
- **Library** — lessons by stage/grade/subject/term/unit, search and filters, saved lessons, personal notes, completion tracking.
- **Progress analytics** — learning hours, per-subject performance, strong and weak areas, recent attempts, all from real saved data.
- **Future skills** — eight learning paths (AI, Python, web, design, digital creativity, critical thinking, research, content creation) with saved progress.
- **Teacher** — classes with join codes, assignments, submission grading and feedback, student progress inside the teacher's own classes.
- **Parent** — links a child with the student's link code, then sees a progress summary only; a parent cannot edit the student's data.
- **Administration** — users and roles, content, subjects and grades management (add a subject or a grade and it appears everywhere in the platform), a full quiz builder (questions, options, the correct answer, explanations, time limit), platform stats and an activity log. Editing a sample quiz creates your own copy.

## Demo accounts

On the sign-in page, one tap opens any role. Password for all demo accounts: `nexora123`

| Role | Email |
| --- | --- |
| Student | student@nexora.demo |
| Teacher | teacher@nexora.demo |
| Parent | parent@nexora.demo |
| Administrator | admin@nexora.demo |

## Honest limits (shown in the UI, not hidden)

- Sign-in, database and all persistence are **local to the browser** (localStorage). Production needs Supabase Auth and a Postgres table set; the seam is documented in the app's Settings and the admin integrations panel.
- **NEXORA AI** is an interface with a local fallback that points at platform lessons and quizzes. A real assistant needs an AI service key held on a server, never in the browser.
- File uploads and live notifications are not connected.
- Every lesson and quiz is marked **sample content** — illustrative material written for this demo, not the official Egyptian ministry curriculum.

## Structure

```
index.html        shell
app.css           design system, both themes, RTL/LTR layouts
i18n.js           Arabic and English dictionaries
data.js           curriculum structure, sample lessons and quizzes, skill paths
store.js          localStorage data layer, auth, analytics, XP and badges
ui.js             icons, toasts, modals, charts, small components
app.js            router, shell, landing, auth, settings, assistant
view-student.js   dashboard, library, lesson, analytics, future skills
view-quiz.js      quiz list, timed runner, grading, results
view-planner.js   timetable, tasks, exams, focus timer, goals
view-academy.js   courses, modules, text and video lessons
view-roles.js     teacher, parent and admin views
view-admin.js     subjects and grades management, quiz builder
```
