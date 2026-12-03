import { isFulfilled as p, isRejectedWithValue as n, isAction as f } from "@reduxjs/toolkit";
import { r as u, s as d } from "../apiStatus-B8pCNQRn.js";
import { logout as l } from "../utils/auth.es.js";
const c = "api/";
function A(e) {
  if (e === 401) return "sessionExpired";
  if (e === 403) return "forbidden";
  if (e === "FETCH_ERROR" || typeof e == "number" && e >= 500)
    return "server";
}
const y = (e) => (t) => (r) => {
  const i = t(r);
  if ((p(r) || n(r)) && r.type.startsWith(c)) {
    const o = n(r) ? r.payload?.status : 200;
    typeof o == "number" && e.dispatch(u(Date.now()));
    const s = A(o);
    s && e.dispatch(d(s));
  }
  return i;
}, g = (e) => (t) => (r) => {
  const i = t(r);
  return f(r) && r.type === "session/logout" && l(), i;
};
export {
  y as apiStatusMiddleware,
  g as logoutMiddleware
};
//# sourceMappingURL=index.es.js.map
