import { i as Tt } from "../index-BE-uSkLK.js";
import { i as kt } from "../index-jajHW612.js";
import { L as Bt, a as zt, b as Ct, c as Rt, N as $t } from "../Navigate-CCGSrY0W.js";
import { L as Mt } from "../LinkButton-Bx0ZVW3I.js";
import { i as Ot } from "../index-IXGAdLKG.js";
import { jsx as l, Fragment as $, jsxs as y } from "react/jsx-runtime";
import { Tooltip as w, IconButton as M, Typography as S, Button as z, useScrollTrigger as O, AppBar as E, Container as j, Toolbar as U, List as _, Grid as b, Link as D, Stack as F, TablePagination as N, Box as A } from "@mui/material";
import B, { useState as G, useEffect as C, cloneElement as V } from "react";
import { wrap as Y } from "../utils/general.es.js";
import { ContentCopy as H, Download as q } from "@mui/icons-material";
import "../auth-gIOzqmde.js";
import { a as J } from "../general-CtTJPCJn.js";
import "react-router";
import "yup";
import "../palette-CYwuLBW7.js";
import { I as jt } from "../Image-mkNhOo5p.js";
import { h as K } from "../api-vqkeMjJB.js";
import { S as _t } from "../api-vqkeMjJB.js";
import { u as P } from "../api-Cs4Y-WeI.js";
const at = ({
  open: e = !1,
  onClick: i,
  ...t
}) => {
  const [r, o] = B.useState(e);
  return B.useEffect(() => {
    o(e);
  }, [e]), /* @__PURE__ */ l(
    w,
    {
      open: r,
      onMouseOver: () => {
        r || o(!0);
      },
      onMouseLeave: () => {
        o(!1);
      },
      onClick: Y(
        {
          after: () => {
            o(!r);
          }
        },
        i
      ),
      ...t
    }
  );
}, ct = ({
  content: e,
  children: i = /* @__PURE__ */ l(H, {}),
  ...t
}) => /* @__PURE__ */ l(
  M,
  {
    "data-testid": "copy-icon-button",
    onClick: () => {
      navigator.clipboard.writeText(e);
    },
    ...t,
    children: i
  }
), lt = ({
  seconds: e,
  start: i = !0,
  onEnd: t,
  ...r
}) => {
  e = Math.floor(e);
  const o = J(e)[0], [n, s] = G(!i);
  o === 0 && !n && (s(!0), t()), e = Math.floor(o % 60);
  const a = Math.floor(o / 60);
  return /* @__PURE__ */ l($, { children: o > 0 && /* @__PURE__ */ y(S, { ...r, children: [
    a > 0 && `${a} ${a > 1 ? "mins" : "min"} `,
    e > 0 && `${e} ${e > 1 ? "secs" : "sec"}`
  ] }) });
}, ut = ({
  children: e = "Download",
  endIcon: i = /* @__PURE__ */ l(q, {}),
  file: t,
  ...r
}) => {
  let o, n;
  if ("mimeType" in t) {
    const { text: s, mimeType: a, name: c, charset: m = "utf-8" } = t;
    let { extension: f } = t;
    f || (f = "." + { plain: "txt", csv: "csv" }[a]), n = {
      download: c + f,
      href: `data:text/${a};charset=${m},${encodeURIComponent(s)}`
    };
  } else
    o = URL.createObjectURL(t), n = { href: o };
  return C(() => () => {
    o && URL.revokeObjectURL(o);
  }, [o]), /* @__PURE__ */ l(z, { endIcon: i, ...r, ...n, children: e });
}, mt = ({
  containerProps: e,
  toolbarProps: i,
  elevation: t = 4,
  children: r,
  ...o
}) => {
  const n = O({
    disableHysteresis: !0,
    threshold: 0
  });
  return V(
    /* @__PURE__ */ l(E, { elevation: t, ...o, children: /* @__PURE__ */ l(j, { ...e, children: /* @__PURE__ */ l(U, { ...i, children: r }) }) }),
    {
      position: n ? "fixed" : "sticky"
    }
  );
}, pt = ({
  children: e,
  inputProps: i,
  ...t
}) => /* @__PURE__ */ y(z, { component: "label", ...t, children: [
  e,
  /* @__PURE__ */ l("input", { type: "file", hidden: !0, ...i })
] }), ft = ({
  styleType: e,
  listProps: i = {},
  pl: t = 4,
  children: r
}) => {
  const { sx: o, ...n } = i, s = { display: "list-item" };
  return /* @__PURE__ */ l(
    _,
    {
      sx: {
        listStyleType: e,
        pl: t,
        ".MuiListItem-root": s,
        ".MuiListItemText-root": s,
        ...o
      },
      ...n,
      children: r
    }
  );
}, dt = ({
  rows: e,
  containerProps: i = {},
  globalItemProps: t
}) => {
  const r = Number(i.columns ?? 12), o = (a) => Math.floor(r / a), n = (a, c, m) => Math.floor(c / o(m)) * e.length + a, s = (a, c) => {
    const m = e[0].length % o(c);
    return m !== 0 && a === e[0].length - 1 ? (r - m * c) / 2 : 0;
  };
  return /* @__PURE__ */ l(b, { container: !0, ...i, children: e.map(
    (a, c) => a.map(({ element: m, itemProps: f = {} }, u) => /* @__PURE__ */ l(
      b,
      {
        order: {
          xs: n(c, u, t.size.xs),
          sm: n(c, u, t.size.sm),
          md: n(c, u, t.size.md),
          lg: n(c, u, t.size.lg),
          xl: n(c, u, t.size.xl)
        },
        offset: {
          xs: s(u, t.size.xs),
          sm: s(u, t.size.sm),
          md: s(u, t.size.md),
          lg: s(u, t.size.lg),
          xl: s(u, t.size.xl)
        },
        ...t,
        ...f,
        children: m
      },
      `${c}-${u}`
    ))
  ) });
}, ht = ({
  elementId: e,
  options: i,
  ...t
}) => /* @__PURE__ */ l(
  D,
  {
    ...t,
    onClick: () => {
      document.getElementById(e)?.scrollIntoView(i);
    }
  }
), gt = ({
  children: e,
  useLazyListQuery: i,
  preferCacheValue: t,
  filters: r,
  page: o = 0,
  rowsPerPage: n = 50,
  rowsPerPageOptions: s = [50, 100, 150],
  stackProps: a,
  onRowsPerPageChange: c,
  onPageChange: m,
  ...f
}) => {
  const [u, x] = i(), [{ limit: d, page: T, offset: g }, v] = P({
    page: o,
    limit: n
  });
  C(
    () => {
      u({ limit: d, offset: g, ...r }, t);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      u,
      d,
      g,
      // eslint-disable-next-line react-hooks/exhaustive-deps,@typescript-eslint/no-unsafe-assignment
      ...Object.values(r || {}),
      t
    ]
  );
  const { count: k, max_limit: L } = x.data || {};
  return L && (s = s.filter(
    (p) => p <= L
  )), /* @__PURE__ */ y(F, { ...a, children: [
    K(
      x,
      ({ data: p }) => e(p, {
        limit: d,
        page: T,
        offset: g,
        count: k,
        maxLimit: L
      })
    ),
    /* @__PURE__ */ l(
      N,
      {
        component: "div",
        count: k ?? 0,
        rowsPerPage: d,
        onRowsPerPageChange: (p) => {
          v({ limit: parseInt(p.target.value), page: 0 }), c && c(p);
        },
        page: T,
        onPageChange: (p, h) => {
          v(({ limit: R }) => ({ limit: R, page: h })), m && m(p, h);
        },
        rowsPerPageOptions: s.sort((p, h) => p - h),
        ...f
      }
    )
  ] });
}, Lt = ({
  src: e,
  style: i = {},
  ...t
}) => /* @__PURE__ */ l(
  A,
  {
    component: "iframe",
    width: "100%",
    src: e,
    title: "YouTube video player",
    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen",
    style: { border: "0px", aspectRatio: "16 / 9", ...i },
    ...t
  }
);
export {
  at as ClickableTooltip,
  ct as CopyIconButton,
  lt as Countdown,
  ut as DownloadFileButton,
  mt as ElevatedAppBar,
  jt as Image,
  pt as InputFileButton,
  ft as ItemizedList,
  Bt as Link,
  Mt as LinkButton,
  zt as LinkIconButton,
  Ct as LinkListItem,
  Rt as LinkTab,
  $t as Navigate,
  dt as OrderedGrid,
  ht as ScrollIntoViewLink,
  _t as SyncError,
  gt as TablePagination,
  Lt as YouTubeVideo,
  Tt as forms,
  kt as pages,
  Ot as tables
};
//# sourceMappingURL=index.es.js.map
