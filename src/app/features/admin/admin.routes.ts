import { Routes } from '@angular/router';
import { AdminShellComponent } from './admin-shell.component';

export const adminRoutes: Routes = [
  {
    path: '',
    component: AdminShellComponent,
    children: [
      {
        path: 'tasks',
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./tasks/task-list/task-list.component').then(m => m.TaskListComponent),
          },
          {
            path: 'new',
            loadComponent: () =>
              import('./tasks/task-form/task-form.component').then(m => m.TaskFormComponent),
          },
          {
            path: ':id',
            loadComponent: () =>
              import('./tasks/task-form/task-detail.component').then(m => m.TaskDetailComponent),
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              import('./tasks/task-form/task-form.component').then(m => m.TaskFormComponent),
          },
        ],
      },
      {
        path: 'users',
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./users/user-list/user-list.component').then(m => m.UserListComponent),
          },
          {
            path: 'new',
            loadComponent: () =>
              import('./users/user-form/user-form.component').then(m => m.UserFormComponent),
          },
          {
            path: ':id',
            loadComponent: () =>
              import('./users/user-detail/user-detail.component').then(m => m.UserDetailComponent),
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              import('./users/user-form/user-form.component').then(m => m.UserFormComponent),
          },
        ],
      },
      {
        path: '',
        redirectTo: 'tasks',
        pathMatch: 'full',
      },
    ],
  },
];
