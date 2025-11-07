"use strict";
/**
 * Waits for the given number of seconds.
 * @param seconds Number of seconds to wait
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.waitSeconds = void 0;
const waitSeconds = (seconds) => new Promise((resolve) => setTimeout(resolve, seconds * 1000));
exports.waitSeconds = waitSeconds;
