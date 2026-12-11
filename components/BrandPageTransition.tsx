"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { requiresDocumentNavigation } from "@/lib/cms/localized-request";
import "./BrandPageTransition.css";

type TransitionPhase = "idle" | "cover" | "covered" | "reveal";

/** A staggered stripe curtain echoes the Safari Crafters mark during route changes. */
export function BrandPageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const phaseRef = useRef<TransitionPhase>("idle");
  const previousPathRef = useRef(pathname);
  const pendingPathRef = useRef<string | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const changePhase = (next: TransitionPhase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  useEffect(() => {
    const clearTimers = () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };

    const finishReveal = () => {
      changePhase("idle");
      pendingPathRef.current = null;
      clearTimers();
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (phaseRef.current !== "idle" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const target = event.target instanceof Element ? event.target.closest("a") : null;
      if (!target || target.hasAttribute("download") || (target.target && target.target !== "_self")) return;

      const url = new URL(target.href, window.location.href);
      if (url.origin !== window.location.origin || requiresDocumentNavigation(window.location.pathname, url.pathname)) return;
      if (url.pathname === window.location.pathname) return;

      event.preventDefault();
      pendingPathRef.current = url.pathname;
      changePhase("cover");
      clearTimers();

      timersRef.current.push(setTimeout(() => {
        changePhase("covered");
        router.push(`${url.pathname}${url.search}${url.hash}`);
        // If a route fails to resolve, release the cover instead of trapping the page.
        timersRef.current.push(setTimeout(() => {
          if (phaseRef.current === "covered") {
            changePhase("reveal");
            timersRef.current.push(setTimeout(finishReveal, 520));
          }
        }, 4000));
      }, 500));
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimers();
    };
  }, [router]);

  useEffect(() => {
    if (previousPathRef.current === pathname) return;
    previousPathRef.current = pathname;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      phaseRef.current = "idle";
      setPhase("idle");
      pendingPathRef.current = null;
      return;
    }

    if (pendingPathRef.current) {
      changePhase("reveal");
    } else {
      // Back/forward and programmatic navigation get the same incoming reveal.
      changePhase("cover");
      requestAnimationFrame(() => changePhase("reveal"));
    }

    timersRef.current.forEach(clearTimeout);
    const timer = setTimeout(() => {
      phaseRef.current = "idle";
      setPhase("idle");
      pendingPathRef.current = null;
      timersRef.current = [];
    }, 520);
    timersRef.current = [timer];
  }, [pathname]);

  return (
    <div className={`brand-page-transition${phase !== "idle" ? ` is-${phase}` : ""}`} aria-hidden="true" data-transition-phase={phase}>
      {Array.from({ length: 7 }, (_, index) => (
        <span className="brand-page-transition-stripe" key={index} />
      ))}
      <img className="brand-page-transition-logo" src="/brand/safari-crafters-logo.svg" alt="" />
    </div>
  );
}
