import {
  type Middleware,
  isFulfilled,
  isRejectedWithValue,
} from "@reduxjs/toolkit"

import {
  type ApiError,
  recordServerRequest,
  setApiError,
} from "../slices/apiStatus"

// The actions of an API made with `createApi` (see src/api) are prefixed with
// its reducer path.
const API_ACTION_PREFIX = "api/"

/** The error to tell the user about for a failed request's status, if any. */
function getApiError(status: unknown): ApiError | undefined {
  if (status === 401) return "sessionExpired"
  if (status === 403) return "forbidden"
  if (
    status === "FETCH_ERROR" ||
    (typeof status === "number" && status >= 500)
  ) {
    return "server"
  }
  return undefined
}

/**
 * Keeps `apiStatusSlice` up to date with the API's requests:
 * - when the server last handled one, for the idle-session warning;
 * - errors the user should be told about (see `getApiError`). Any other error
 *   (e.g. 400 or 404) is left to the component that made the request.
 *
 * Requests answered from the cache never reach the server, and so aren't
 * fulfilled or rejected with a value: they're rejected by a condition.
 */
export const apiStatusMiddleware: Middleware = store => next => action => {
  const result = next(action)

  const isApiAction =
    (isFulfilled(action) || isRejectedWithValue(action)) &&
    action.type.startsWith(API_ACTION_PREFIX)

  if (isApiAction) {
    // Network errors (e.g. "FETCH_ERROR") never reached the server.
    const status = isRejectedWithValue(action)
      ? (action.payload as { status?: unknown } | undefined)?.status
      : 200
    if (typeof status === "number") {
      store.dispatch(recordServerRequest(Date.now()))
    }

    const error = getApiError(status)
    if (error) store.dispatch(setApiError(error))
  }

  return result
}
