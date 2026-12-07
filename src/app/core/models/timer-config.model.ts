/**
 * Timer configuration. Pass a NEW object every time you want to (re)start the
 * timer, even if `minutes` is the same. A new reference makes the input signal
 * change, which re-runs the effect.
 */
export interface TimerConfig {
  minutes: number;
}
