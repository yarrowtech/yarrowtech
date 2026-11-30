import React, { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const PRIVATE = ["/admin", "/manager", "/techlead", "/client", "/product-user"];

// A brand-colored layer sweeps up over the screen and away whenever the page
// (path) changes. Skipped for the first load, private areas and reduced motion.
export default function PageTransition() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  const [run, setRun] = useState(0);

  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    const wasPrivate = PRIVATE.some((p) => previous.current.startsWith(p) || pathname.startsWith(p));
    previous.current = pathname;
    if (wasPrivate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setRun((n) => n + 1);
  }, [pathname]);

  if (!run) return null;
  return (
    <div key={run} className="page-curtain" aria-hidden="true">
      <span />
    </div>
  );
}
