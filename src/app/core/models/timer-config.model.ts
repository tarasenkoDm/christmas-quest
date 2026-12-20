/**
 * Timer configuration. The countdown runs until the absolute `endsAt` time,
 * so it survives page reloads and is not affected by background-tab throttling.
 * Pass a NEW object to (re)start the timer.
 */
export interface TimerConfig {
  /** Epoch ms when the countdown reaches 00:00. */
  endsAt: number;
}
