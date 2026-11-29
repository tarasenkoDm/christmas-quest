---
sessionId: session-261117-183855-188a
---

# Task List

# Christmas Quest — Sequential Task List (38 tasks)

Derived from `.junie/plans/christmas-quest-dev-plan.md` and `SPEC.md`.

---

### Phase 1: Core Infrastructure (Tasks 1–10)

**Task 1: Create data models**
Create TypeScript interfaces for `User`, `Task`, and `Progress` in `src/app/core/models/`.

**Task 2: Create repository interfaces**
Define TypeScript interfaces for `UserRepository`, `TaskRepository`, `ProgressRepository` in `src/app/core/repositories/`.

**Task 3: Implement UserRepository**
localStorage-backed CRUD + uniqueness + delete cascade + last-admin/self protection. Signal-based output.

**Task 4: Implement TaskRepository**
localStorage-backed CRUD + sort by order (drafts last) + filter by assignedUserId. Signal-based output.

**Task 5: Implement ProgressRepository**
localStorage-backed per-user progress + elapsed time helper + reset. Signal-based output.

**Task 6: Implement AuthService**
Login/logout, session persistence, re-validation on init, `currentUser` signal, role checks.

**Task 7: Implement TimerService**
Simple countdown component, takes seconds as input, displays `MM:SS`, decrements once per second. No pause/stop, no progress bar. Wall-clock accurate.

**Task 7.1: Implement GameTimerService**
Records `startTime` on **Start** button and `finishTime` on quest completion. Calculates elapsed time as `finishTime - startTime`, formats as `MM:SS` for display on quest complete page. No tick loop required.

**Task 8: Create route guards**
AuthGuard (guests → `/`), AdminGuard (non-admins → `/`), QuestGuard (enforce current step only).

**Task 9: Add seed data and auto-seed**
Seed users (admin, alice, bob), Christmas tasks, drafts. Auto-seed on app init if localStorage empty.

**Task 10: Configure app routes and providers**
Register services in `app.config.ts`, set up routes with guards, lazy-load admin module.

---

### Phase 2: Shared UI & Auth (Tasks 11–14)

**Task 11: Create AppHeader component**
Username + Sign Out, admin links (Manage Tasks/Users), responsive.

**Task 12: Create TruncatePipe**
Truncate to ~50 chars with "…". Used in admin tables.

**Task 13: Build Welcome page**
App description, login form for guests, Welcome message + Start/Continue for logged-in users, "no tasks" message.

**Task 14: Build LoginForm component**
Reactive form, case-sensitive matching, error message + red border on failure.

---

### Phase 3: Quest Gameplay (Tasks 15–19)

**Task 15: Build TaskPage component**
"Task N of M", title, description, timer integration, answer input, correct/wrong answer handling.

**Task 16: Build TimerDisplay component**
MM:SS countdown, stage label ("Time's up" when expired). No progress bar. Bound to TimerService.

**Task 17: Build HintCard component**
Bootstrap alert cards, fade-in, stacked under description.

**Task 18: Build AnswerOverlay component**
Correct: spinning 🎄, confetti, ~2s. Wrong: 😢 shake, ~1.5s. Respects `prefers-reduced-motion`.

**Task 19: Build QuestComplete component**
Celebration, elapsed time display in `MM:SS` format from GameTimerService, Play Again button (resets progress).

---

### Phase 4: Admin Tasks (Tasks 20–24)

**Task 20: Build AdminShell component**
Shared layout for admin pages with navigation.

**Task 21: Build Admin TaskList component**
Table with all columns, sort by order, filter dropdown, truncated text, horizontal scroll.

**Task 22: Build Admin TaskDetail component**
Read-only full view of task fields.

**Task 23: Build Admin TaskForm component**
Reactive form: title, description, answers list, timer, hints (add/remove, max 3), assigned user dropdown, order. Create + edit modes.

**Task 24: Add Task Delete confirmation**
Bootstrap modal before delete.

---

### Phase 5: Admin Users (Tasks 25–28)

**Task 25: Build Admin UserList component**
Table: id, username, password, role, actions. Add User button.

**Task 26: Build Admin UserDetail component**
Read-only view of user fields.

**Task 27: Build Admin UserForm component**
Reactive form: username (unique, min 3), password (min 4), role. Create + edit modes. Updates header immediately for logged-in user.

**Task 28: Add User Delete protection and confirmation**
Bootstrap modal, self-protection, last-admin protection, delete cascade (tasks → draft, progress cleared).

---

### Phase 6: Christmas Theme (Task 29)

**Task 29: Apply Christmas theme**
Red/green/gold palette, festive font, snowfall CSS animation, custom buttons, `prefers-reduced-motion`.

---

### Phase 7: Unit Tests (Tasks 30–37)

**Task 30: Write answer-matching tests**
Trim, case-insensitive, multiple answers, whitespace rejection.

**Task 31: Write timer-service tests**
Countdown in MM:SS format, wall-clock accuracy, background-tab catch-up (mock Date.now).

**Task 31.1: Write game-timer-service tests**
Records startTime on Start button, finishTime on quest complete, elapsed time calculation (finishTime - startTime), MM:SS formatting.

**Task 31.2: Write hint-stage-machine tests**
Stage transitions, 0–3 hints.

**Task 32: Write auth-service tests**
Login/logout, session persistence, re-validation, sign out, role states.

**Task 33: Write user-repository tests**
CRUD, uniqueness, delete cascade, last-admin, self-protection.

**Task 34: Write task-repository tests**
CRUD, sort, filter.

**Task 35: Write progress-repository tests**
startedAt, finishedAt, elapsed time formatting, Play Again reset.

**Task 36: Write admin-task-list tests**
Sort toggle, filter logic.

**Task 37: Set up test infrastructure**
Mock localStorage, mock Date.now, test utilities.

# Delivery Steps

###   Step 1: Core infrastructure (Tasks 1–10)
Build the foundation: models, repositories, services, guards, seed data, and routing.
- Create User, Task, Progress data models
- Define and implement 3 repository interfaces with localStorage persistence
- Implement AuthService (login, session, re-validation), TimerService (simple MM:SS countdown), and GameTimerService (startTime/finishTime elapsed time calculator)
- Create 3 route guards (Auth, Admin, Quest)
- Add seed data with auto-seed logic
- Configure app routes and providers

###   Step 2: Shared UI and Auth feature (Tasks 11–14)
Build the welcome page, login form, header, and shared utilities.
- Create AppHeader with username, sign out, and admin links
- Create TruncatePipe for admin tables
- Build Welcome page with Start/Continue flow
- Build LoginForm with reactive form and validation

###   Step 3: Quest gameplay (Tasks 15–19)
Build the task page, timer, hints, overlays, and quest complete page.
- TaskPage: task display, answer input, correct/wrong handling
- TimerDisplay: MM:SS countdown, stage label, no progress bar
- HintCard: fade-in alert cards
- AnswerOverlay: correct (confetti) and wrong (shake) overlays
- QuestComplete: celebration, elapsed time in MM:SS format, Play Again

###   Step 4: Admin tasks management (Tasks 20–24)
Build task CRUD: list, detail, form, and delete.
- AdminShell shared layout
- TaskList: sortable/filterable table with truncated text
- TaskDetail: read-only view
- TaskForm: reactive form with validation (create + edit)
- Delete with Bootstrap confirmation modal

###   Step 5: Admin users management (Tasks 25–28)
Build user CRUD: list, detail, form, and delete with protections.
- UserList: table with actions
- UserDetail: read-only view
- UserForm: reactive form with validation (create + edit)
- Delete with self-protection, last-admin protection, and cascade

###   Step 6: Christmas theme and tests (Tasks 29–37)
Apply the Christmas theme and write all unit tests.
- Theme: red/green/gold palette, snowfall animation, festive font, custom buttons
- Test infrastructure: mock localStorage, mock Date.now
- 9 test files covering answer matching, timer, game timer, hint stage machine, auth, repositories, progress, and admin task list