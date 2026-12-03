import { c as t } from "../apiStatus-B8pCNQRn.js";
import { a as d, b as u, r as p, e as S, d as m, s as I } from "../apiStatus-B8pCNQRn.js";
import i from "../utils/cookies.es.js";
function n(s) {
  const o = {
    isLoggedIn: !!i.get(s)
  };
  return t({
    name: "session",
    initialState: o,
    reducers: (e) => ({
      login: e.reducer((r) => {
        r.isLoggedIn = !0;
      }),
      logout: e.reducer((r) => {
        r.isLoggedIn = !1;
      })
    }),
    selectors: {
      selectIsLoggedIn: (e) => e.isLoggedIn
    }
  });
}
export {
  d as apiStatusSlice,
  u as clearApiError,
  n as createSessionSlice,
  t as createSlice,
  p as recordServerRequest,
  S as selectApiError,
  m as selectLastServerRequestAt,
  I as setApiError
};
//# sourceMappingURL=index.es.js.map
