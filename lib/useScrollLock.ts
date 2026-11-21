import { useEffect } from "react";

// Keeps the page behind an open modal from scrolling. iOS Safari otherwise
// scrolls the document when a touch drag starts outside the modal's own
// scroll area or runs past its end.
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [locked]);
}
