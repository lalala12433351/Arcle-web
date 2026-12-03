import { useSyncExternalStore } from "react";

/** Desktop motion: fine pointer, wide layout, and no reduced-motion request. */
export const FINE_DESKTOP_MOTION =
    "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)";

export const matchesFineDesktopMotion = () =>
    typeof window !== "undefined" && window.matchMedia(FINE_DESKTOP_MOTION).matches;

const subscribeFineDesktop = (onChange: () => void) => {
    const query = window.matchMedia(FINE_DESKTOP_MOTION);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
};

export const useFineDesktopMotion = () =>
    useSyncExternalStore(subscribeFineDesktop, matchesFineDesktopMotion, () => false);

const SHORT_VIEWPORT = "(max-height: 740px)";

const matchesShortViewport = () =>
    typeof window !== "undefined" && window.matchMedia(SHORT_VIEWPORT).matches;

const subscribeShortViewport = (onChange: () => void) => {
    const query = window.matchMedia(SHORT_VIEWPORT);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
};

export const useShortViewport = () =>
    useSyncExternalStore(subscribeShortViewport, matchesShortViewport, () => false);
