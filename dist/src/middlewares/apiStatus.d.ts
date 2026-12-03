import { Middleware } from '@reduxjs/toolkit';
/**
 * Keeps `apiStatusSlice` up to date with the API's requests:
 * - when the server last handled one, for the idle-session warning;
 * - errors the user should be told about (see `getApiError`). Any other error
 *   (e.g. 400 or 404) is left to the component that made the request.
 *
 * Requests answered from the cache never reach the server, and so aren't
 * fulfilled or rejected with a value: they're rejected by a condition.
 */
export declare const apiStatusMiddleware: Middleware;
