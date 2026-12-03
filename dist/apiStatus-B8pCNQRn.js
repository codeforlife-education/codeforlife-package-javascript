import { buildCreateSlice as a, asyncThunkCreator as o } from "@reduxjs/toolkit";
const c = a({
  creators: { asyncThunk: o }
}), i = {}, t = c({
  name: "apiStatus",
  initialState: i,
  reducers: (r) => ({
    recordServerRequest: r.reducer(
      (e, s) => {
        e.lastRequestAt = s.payload;
      }
    ),
    setApiError: r.reducer((e, s) => {
      e.error = s.payload;
    }),
    clearApiError: r.reducer((e) => {
      e.error = void 0;
    })
  }),
  selectors: {
    selectLastServerRequestAt: (r) => r.lastRequestAt,
    selectApiError: (r) => r.error
  }
}), { recordServerRequest: u, setApiError: n, clearApiError: p } = t.actions, { selectLastServerRequestAt: d, selectApiError: A } = t.selectors;
export {
  t as a,
  p as b,
  c,
  d,
  A as e,
  u as r,
  n as s
};
//# sourceMappingURL=apiStatus-B8pCNQRn.js.map
