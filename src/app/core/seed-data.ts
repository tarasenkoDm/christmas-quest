import { User } from './models/user.model';
import { Task } from './models/task.model';

/** Seed users: admin, alice, bob. IDs are fixed so task assignments remain stable. */
export const SEED_USERS: Omit<User, 'id'>[] = [
  { username: 'admin', password: 'admin', role: 'admin' },
  { username: 'alice', password: '1234', role: 'user' },
  { username: 'bob', password: '1234', role: 'user' },
];

/**
 * Christmas-themed seed tasks.
 *
 * User IDs match the seed users above:
 *   admin = 1, alice = 2, bob = 3
 *
 * Tasks are assigned to alice (2), bob (3), and admin (1), plus one draft.
 */
export const SEED_TASKS: Omit<Task, 'id'>[] = [
  // --- Alice's tasks ---
  {
    title: 'The Jingle Bells Riddle',
    description: 'What do you call a snowman with a six-pack?',
    answers: ['snowdad', 'snow dad', 'm'],
    timerMinutes: 0.15,
    hints: [
      { text: 'Think about a playful twist on a common word for a father.', timerMinutes: 0.2 },
      { text: 'It starts with "Snow" and ends with a word for dad.', timerMinutes: 0.25 },
    ],
    assignedUserId: 2,
    order: 1,
  },
  {
    title: 'Christmas Movie Trivia',
    description: 'In "Home Alone", what is the name of the youngest McCallister sibling?',
    answers: ['molly', 'molly mccallister', 'm'],
    timerMinutes: 0.15,
    hints: [
      { text: 'She is often seen in a stroller or crib throughout the movie.', timerMinutes: 0.2 },
      { text: 'Her name is a common nickname for Mary.', timerMinutes: 0.15 },
    ],
    assignedUserId: 2,
    order: 2,
  },
  {
    title: 'The Gift Puzzle',
    description: 'I have branches, but no fruit, trunk, or leaves. What am I?',
    answers: ['bank', 'm'],
    timerMinutes: 0.15,
    hints: [
      { text: 'You might keep your money here.', timerMinutes: 0.15 },
      { text: 'It has branches in many cities.', timerMinutes: 0.25 },
    ],
    assignedUserId: 2,
    order: 3,
  },
  // --- Bob's tasks ---
  {
    title: "Santa's Workshop",
    description: "What is Santa's wife's name?",
    answers: ['mary', 'm'],
    timerMinutes: 0.18,
    hints: [
      { text: 'It is a very common first name.', timerMinutes: 0.15 },
      { text: 'It has four letters and starts with M.', timerMinutes: 0.25 },
    ],
    assignedUserId: 3,
    order: 1,
  },
  {
    title: 'Christmas Carol',
    description: 'Name a Christmas carol that mentions a "partridge".',
    answers: ['the twelve days of christmas', 'twelve days of christmas', 'm'],
    timerMinutes: 0.15,
    hints: [
      { text: 'The title counts something.', timerMinutes: 0.15 },
      { text: 'It mentions twelve of something.', timerMinutes: 0.25 },
    ],
    assignedUserId: 3,
    order: 2,
  },
  {
    title: 'Reindeer Riddle',
    description: 'Which reindeer has the red nose?',
    answers: ['rudolph', 'rudolph the red nosed reindeer', 'm'],
    timerMinutes: 0.5,
    hints: [
      { text: 'He leads the sleigh on cloudy nights.', timerMinutes: 0.25 },
      { text: 'His name starts with R.', timerMinutes: 0.1 },
    ],
    assignedUserId: 3,
    order: 3,
  },
  // --- Admin's tasks ---
  {
    title: 'Winter Wonderland',
    description: "How many reindeer pull Santa's sleigh in total (including Rudolph)?",
    answers: ['9', 'nine', 'm'],
    timerMinutes: 0.1,
    hints: [
      { text: 'There are eight traditional reindeer plus one more.', timerMinutes: 0.15 },
      {
        text: 'Count Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen, and Rudolph.',
        timerMinutes: 0.25,
      },
    ],
    assignedUserId: 1,
    order: 1,
  },
  {
    title: 'Christmas Math',
    description:
      'If there were twelve drummers drumming, eleven pipers piping, and ten lords a-leaping, how many people is that in total?',
    answers: ['33', 'm'],
    timerMinutes: 0.15,
    hints: [
      { text: 'Add the three numbers together.', timerMinutes: 0.15 },
      { text: '12 + 11 + 10 = ?', timerMinutes: 0.25 },
    ],
    assignedUserId: 1,
    order: 2,
  },
  // --- Draft task (unassigned) ---
  {
    title: 'The Mistletoe Mystery',
    description: 'Under what plant is it customary to kiss at Christmas?',
    answers: ['mistletoe', 'm'],
    timerMinutes: 0.18,
    hints: [
      { text: 'It is a small evergreen plant often hung from doorways.', timerMinutes: 0.5 },
      { text: 'Its name starts with M.', timerMinutes: 0.25 },
    ],
    assignedUserId: null,
    order: 1,
  },
];
