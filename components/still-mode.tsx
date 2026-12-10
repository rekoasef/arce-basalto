"use client";

import { useEffect } from "react";

/* `?still` freezes scroll-driven reveals in their final state (full-page captures, print). */
export function StillMode() {
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("still")) {
      document.documentElement.dataset.still = "";
    }
  }, []);
  return null;
}
