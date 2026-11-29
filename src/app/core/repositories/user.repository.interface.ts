import { Observable } from 'rxjs';
import { User } from '../models/user.model';

export interface UserRepository {
  /** Emits the current list of users whenever it changes. */
  users$: Observable<User[]>;

  /** Retrieve all users. */
  getAll(): User[];

  /** Retrieve a single user by ID. Returns undefined if not found. */
  getById(id: number): User | undefined;

  /** Create a new user. Returns the created user with a generated ID. Throws if username already exists. */
  create(user: Omit<User, 'id'>): User;

  /** Update an existing user. Throws if not found or if username already taken by another user. */
  update(id: number, changes: Partial<Omit<User, 'id'>>): User;

  /** Delete a user by ID. Tasks become drafts and progress is cleared. Throws if not found or deleting the last admin. */
  delete(id: number): void;

  /** Check if a username is already taken (case-sensitive). Excludes the given ID for updates. */
  isUsernameTaken(username: string, excludeId?: number): boolean;
}
