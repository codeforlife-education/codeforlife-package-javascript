const n = {
  login: {
    teacher: "/login/teacher/",
    student: "/login/student/",
    indy: "/login/independent/"
  },
  home: "/",
  /** Any request resets the server's idle-session timer: this one is empty. */
  resetSessionTime: "/user/reset_session_time/",
  /** Restarts the hour until the user's next screen-time reminder. */
  resetScreentimeWarning: "/user/reset_screentime_warning/"
};
function t(e) {
  window.location.assign(e);
}
async function i(e) {
  await fetch(e, { credentials: "same-origin" });
}
export {
  i as getLegacy,
  n as legacyPaths,
  t as navigateToLegacy
};
//# sourceMappingURL=legacy.es.js.map
