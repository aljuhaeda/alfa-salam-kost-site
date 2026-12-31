"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/* Inertial wheel scrolling, same feel as the portfolio site. Touch keeps the
   phone's own scrolling. Lenis turns itself off under reduced motion.
   No `anchors` option: Next already scrolls to #links, and both at once can
   land in the wrong place. */
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.12, autoRaf: true, stopInertiaOnNavigate: true });
    return () => lenis.destroy();
  }, []);

  return null;
}
