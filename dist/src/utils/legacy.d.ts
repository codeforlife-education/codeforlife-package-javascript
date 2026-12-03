/**
 * Pages and endpoints of the legacy Django app (the monolith that serves the
 * pages the new frontends haven't replaced yet).
 *
 * The new frontends are served from the same origin as the legacy app, so
 * these are root-relative paths. They aren't routes of any frontend, so they
 * must be navigated to with a full page load (see `navigateToLegacy`).
 */
export type LegacyUserType = "teacher" | "student" | "indy";
export declare const legacyPaths: {
    readonly login: {
        teacher: string;
        student: string;
        indy: string;
    };
    readonly home: "/";
    /** Any request resets the server's idle-session timer: this one is empty. */
    readonly resetSessionTime: "/user/reset_session_time/";
    /** Restarts the hour until the user's next screen-time reminder. */
    readonly resetScreentimeWarning: "/user/reset_screentime_warning/";
};
/**
 * Navigate to a page served by the legacy app. A full page load is required
 * because the page isn't one of the frontend's routes.
 */
export declare function navigateToLegacy(path: string): void;
/** Sends a GET request to the legacy app, ignoring its (empty) response. */
export declare function getLegacy(path: string): Promise<void>;
