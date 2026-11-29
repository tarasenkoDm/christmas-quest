import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { UserRepository } from './core/repositories/user.repository.interface';
import { TaskRepository } from './core/repositories/task.repository.interface';
import { ProgressRepository } from './core/repositories/progress.repository.interface';
import { UserRepositoryImpl } from './core/repositories/user.repository';
import { TaskRepositoryImpl } from './core/repositories/task.repository';
import { ProgressRepositoryImpl } from './core/repositories/progress.repository';
import { AuthService } from './core/services/auth.service';
import { TimerService } from './core/services/timer.service';
import { GameTimerService } from './core/services/game-timer.service';
import { SeedService } from './core/services/seed.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // Repository implementations
    { provide: UserRepositoryImpl, useClass: UserRepositoryImpl },
    { provide: TaskRepositoryImpl, useClass: TaskRepositoryImpl },
    { provide: ProgressRepositoryImpl, useClass: ProgressRepositoryImpl },
    // Services
    AuthService,
    TimerService,
    GameTimerService,
    SeedService,
    // Auto-seed on app init
    {
      provide: 'APP_INITIALIZER',
      useFactory: (seedService: SeedService) => () => seedService.seedIfNeeded(),
      deps: [SeedService],
      multi: true,
    },
  ],
};
