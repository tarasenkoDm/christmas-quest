import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { AdminGuard } from './core/guards/admin.guard';
import { QuestGuard } from './core/guards/quest.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/auth/welcome/welcome.component').then((m) => m.WelcomeComponent),
  },
  {
    path: 'quest',
    canActivate: [AuthGuard, QuestGuard],
    children: [
      {
        path: 'complete',
        loadComponent: () =>
          import('./features/quest/quest-complete/quest-complete.component').then(
            (m) => m.QuestCompleteComponent,
          ),
      },
      {
        path: ':step',
        loadComponent: () =>
          import('./features/quest/task-page/task-page.component').then((m) => m.TaskPageComponent),
      },
    ],
  },
  {
    path: 'admin',
    canActivate: [AuthGuard, AdminGuard],
    loadChildren: () => import('./features/admin/admin.routes').then((m) => m.adminRoutes),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
