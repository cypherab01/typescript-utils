/**
 * Waits for the given number of seconds.
 * @param seconds Number of seconds to wait
 */

export const waitSeconds = (seconds: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, seconds * 1000));
