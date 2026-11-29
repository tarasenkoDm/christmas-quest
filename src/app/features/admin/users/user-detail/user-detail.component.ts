import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UserRepositoryImpl } from '../../../../core/repositories/user.repository';

/** Admin UserDetail — read-only view of a single user. */
@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './user-detail.component.scss',
  templateUrl: './user-detail.component.html',
})
export class UserDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly userRepository = inject(UserRepositoryImpl);

  readonly user = computed(() => {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    return this.userRepository.getById(id) ?? null;
  });
}
