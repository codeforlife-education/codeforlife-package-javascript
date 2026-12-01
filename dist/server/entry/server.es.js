import { jsx as t } from "react/jsx-runtime";
import { createRoutesFromElements as C, StaticRouter as S, matchRoutes as y } from "react-router";
import { StrictMode as R } from "react";
import T from "@emotion/server/create-instance";
import g from "node:fs/promises";
import { renderToString as k } from "react-dom/server";
import { D as A, c as E } from "../../common-BQDBPfA-.js";
import F from "../DefaultRoutes.es.js";
const v = "codeforlife", x = {
  name: v
};
async function J({
  App: s,
  routes: e,
  catchAllRoute: a = A,
  createEmotionCacheOptions: i,
  ...m
}) {
  const l = await g.readFile(
    `./node_modules/${x.name}/dist/style.css`,
    "utf-8"
  );
  function f(o) {
    const r = E(i), n = T(r), c = k(
      /* @__PURE__ */ t(R, { children: /* @__PURE__ */ t(s, { emotionCache: r, ...m, children: /* @__PURE__ */ t(S, { location: o, children: /* @__PURE__ */ t(F, { catchAll: a, children: e }) }) }) })
    ), h = n.extractCriticalToChunks(c), p = n.constructStyleTagsFromChunks(h);
    return {
      html: c,
      head: `${p}<style data-cfl>${l}</style>`
    };
  }
  const u = C(e);
  function d(o) {
    return !!y(u, o)?.length;
  }
  return { render: f, matchesRoute: d };
}
export {
  J as default
};
//# sourceMappingURL=server.es.js.map
