/**
 * Pages and endpoints of the legacy Django app (the monolith that serves the
 * pages the new frontends haven't replaced yet).
 *
 * The new frontends are served from the same origin as the legacy app, so
 * these are root-relative paths. They aren't routes of any frontend, so they
 * must be navigated to with a full page load (see `navigateToLegacy`).
 */
export type LegacyUserType = "teacher" | "student" | "indy"

export const legacyPaths = {
  login: {
    teacher: "/login/teacher/",
    student: "/login/student/",
    indy: "/login/independent/",
  } satisfies Record<LegacyUserType, string>,
  home: "/",
  /** Any request resets the server's idle-session timer: this one is empty. */
  resetSessionTime: "/user/reset_session_time/",
  /** Restarts the hour until the user's next screen-time reminder. */
  resetScreentimeWarning: "/user/reset_screentime_warning/",
} as const

/**
 * Navigate to a page served by the legacy app. A full page load is required
 * because the page isn't one of the frontend's routes.
 */
export function navigateToLegacy(path: string) {
  window.location.assign(path)
}

/** Sends a GET request to the legacy app, ignoring its (empty) response. */
export async function getLegacy(path: string) {
  await fetch(path, { credentials: "same-origin" })
}
