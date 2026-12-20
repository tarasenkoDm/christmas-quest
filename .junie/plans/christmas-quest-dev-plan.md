---
sessionId: session-261117-183855-188a
---

# Requirements

### Overview
Build a Christmas-themed quest game where players log in, solve a sequence of timed tasks with hints, and track progress. Admins manage tasks and users. All data persists in localStorage.

### Scope

**In Scope:**
- Authentication with session persistence (localStorage)
- Welcome page with login, Start/Continue flow
- Quest gameplay: timed tasks with progressive hints, answer matching, overlays
- Quest complete page with elapsed time
- Admin: full CRUD for tasks and users with sorting, filtering, validation
- Christmas theme (Bootstrap 5 + SCSS)
- Vitest unit tests for core logic

**Out of Scope:**
- E2E tests
- Real backend (repositories use localStorage)
- i18n
- Password encryption (demo-grade auth)

### User Stories
1. As a **guest**, I want to log in so I can play the quest.
2. As a **user**, I want to start and complete my assigned tasks in order so I can finish the quest.
3. As a **user**, I want hints to appear when the timer expires so I can still solve the task.
4. As a **user**, I want to see my progress and resume where I left off.
4.1. As a **user**, I want the task timer to keep running and already-shown hints to stay visible when I reload the page.
5. As an **admin**, I want to create, edit, and delete tasks so I can manage the quest content.
6. As an **admin**, I want to create, edit, and delete users so I can manage access.
7. As an **admin**, I want to filter and sort tasks so I can find what I need.


# Technical Design

### Current State
- Blank Angular 22 scaffold: `src/app/` contains only `app.component`, empty routes, and basic config
- Bootstrap 5 + SCSS reset in `src/styles.scss`
- Vitest configured in `package.json`
- No features implemented

### Architecture Decisions
- **Repositories**: Each entity (User, Task, Progress) has a repository interface + localStorage implementation. AuthService manages session.
- **Feature folders**: `core/` (shared services, guards), `shared/` (UI components, pipes), `features/` (auth, quest, admin with nested tasks/users)
- **Timer**: Simple countdown component (`TimerDisplay`) — takes a `TimerConfig { endsAt }` (epoch ms deadline) as input, displays `MM:SS`. Remaining time is recomputed from `endsAt - Date.now()` on every tick (250 ms), so it is wall-clock accurate and catches up after background-tab throttling. No pause/stop controls. No progress bar.
- **Timer & hint persistence across reloads**: `Progress.stepStartedAt` records when the current step began (set on **Start** and on each step advance). The task page derives everything from the clock — no in-memory counters:
  - Phases per task: `[task.timerMinutes, hint1.timerMinutes, …, hintN.timerMinutes]`.
  - `syncWithClock()` walks the phases from `stepStartedAt` to find the current phase → hints `0..phase-1` are revealed, the timer counts down to the end of the current phase, and the answer is revealed once all phases have elapsed.
  - Runs when a task loads and whenever the timer finishes; a new `TimerConfig` is only emitted when `endsAt` changes (prevents an expired-timer restart loop).
  - Time spent with the page closed still counts. Legacy progress without `stepStartedAt` is backfilled with "now" via `ensureStepStartedAt()`.
- **Hidden Game Timer**: Records `startTime` on **Start** button and `finishTime` on quest completion. Elapsed time = `finishTime - startTime`. Not displayed during gameplay. Shows `MM:SS` on quest complete page.
- **Admin routes**: Lazy-loaded via Angular route configuration.
- **Signals**: All state exposed as signal-based services for reactive UI binding.

### Directory Structure
```
src/app/
  app.routes.ts
  app.config.ts
  app.component.ts
  core/
    models/
      user.model.ts
      task.model.ts
      progress.model.ts
    repositories/
      user.repository.ts
      task.repository.ts
      progress.repository.ts
      user.repository.interface.ts
      task.repository.interface.ts
      progress.repository.interface.ts
    services/
      auth.service.ts
      timer.service.ts
    guards/
      auth.guard.ts
      admin.guard.ts
      quest.guard.ts
    seed-data.ts
  shared/
    components/
      app-header.component.ts
    pipes/
      truncate.pipe.ts
  features/
    auth/
      auth.routes.ts
      welcome.component.ts
      login-form.component.ts
    quest/
      quest.routes.ts
      task-page.component.ts
      quest-complete.component.ts
      components/
        timer-display.component.ts
        hint-card.component.ts
        answer-overlay.component.ts
    admin/
      admin.routes.ts
      admin-shell.component.ts
      tasks/
        task-list.component.ts
        task-detail.component.ts
        task-form.component.ts
        task-table.component.ts
      users/
        user-list.component.ts
        user-detail.component.ts
        user-form.component.ts
```

### Data Models
- **User**: `id`, `username`, `password`, `role` ('admin' | 'user')
- **Task**: `id`, `title`, `description`, `answers[]`, `timerMinutes`, `hints[]`, `assignedUserId`, `order`
- **Progress**: `userId`, `currentStep`, `startedAt`, `finishedAt`, `stepStartedAt` (start of the current step; drives the task timer and hint schedule)
- **TimerConfig**: `endsAt` (epoch ms when the countdown reaches `00:00`)
- **Session**: stored user `id` in localStorage key `quest_session`

### Key Services
- **UserRepository**: CRUD for users, uniqueness validation, delete cascade (tasks → draft, progress cleared), last-admin protection
- **TaskRepository**: CRUD for tasks, sort by order, filter by assigned user
- **ProgressRepository**: get/update progress per user, elapsed time calculation, sets `stepStartedAt` on `start()` / `advanceStep()`, `ensureStepStartedAt()` backfills legacy records
- **AuthService**: login/logout, session persistence, re-validation on app start, current user signal
- **TimerDisplay** (component, replaces the former TimerService): countdown to `TimerConfig.endsAt`, displays `MM:SS`, wall-clock accurate, emits `isFinished` once, no progress bar
- **GameTimerService**: records `startTime` on **Start** button and `finishTime` on quest complete, calculates elapsed time as `finishTime - startTime`, formats as `MM:SS`

### Route Guards
- **AuthGuard**: redirects guests from `/quest/*` and `/admin/*` to `/`
- **AdminGuard**: redirects non-admins from `/admin/*` to `/`
- **QuestGuard**: enforces current step only (no skipping, no going back)

### Seed Data
- Users: `admin/admin` (admin), `alice/1234` (user), `bob/1234` (user)
- Christmas-themed tasks assigned to alice and bob, plus drafts


# Testing

### Test Strategy
Vitest unit tests covering core logic (no E2E tests per spec).

### Test Files
1. **answer-matching.spec.ts** — trim, case-insensitive, multiple answers, whitespace-only rejection
2. **timer-display.spec.ts** — countdown to `endsAt` in MM:SS format, wall-clock accuracy, background-tab catch-up, already-expired `endsAt` finishes immediately (mock Date.now)
3. **game-timer-service.spec.ts** — starts on Start button, elapsed time tracking, MM:SS formatting
4. **hint-stage-machine.spec.ts** — stage transitions, 0–3 hints; `syncWithClock()` restores the correct phase, revealed hints, answer and `endsAt` after a reload (mid-task, mid-hint, all phases elapsed)
5. **auth-service.spec.ts** — login/logout, session persistence, re-validation on start, guest/user/admin states
6. **user-repository.spec.ts** — CRUD, username uniqueness, delete cascade, last-admin protection, self-protection
7. **task-repository.spec.ts** — CRUD, sort by order, filter by assigned user
8. **progress-repository.spec.ts** — startedAt/stepStartedAt on Start, stepStartedAt updated on advance, finishedAt on complete, `ensureStepStartedAt()` backfill, elapsed time formatting, Play again reset
9. **admin-task-list.spec.ts** — sort toggle, filter dropdown logic

### Validation Approach
- Mock localStorage via `Storage` interface implementation
- Mock `Date.now()` for timer tests using `vi.spyOn`
- Test repository interfaces, not implementations, where possible
