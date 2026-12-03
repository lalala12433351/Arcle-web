import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "@/router";

const PageReadyContext = createContext<() => (() => void) | void>(() => {});

const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Covers route changes only. The first paint stays visible so a
 * stalled animation cannot leave the page blank.
 */
const PageOpen = ({ children }: { children: ReactNode }) => {
    const { pathname } = useLocation();
    const [covered, setCovered] = useState(false);
    const firstPath = useRef(true);

    useLayoutEffect(() => {
        if (firstPath.current) {
            firstPath.current = false;
            return;
        }
        if (prefersReducedMotion()) return;

        setCovered(true);
        let frame = 0;
        const reveal = requestAnimationFrame(() => {
            frame = requestAnimationFrame(() => setCovered(false));
        });
        const fallback = window.setTimeout(() => setCovered(false), 900);
        return () => {
            cancelAnimationFrame(reveal);
            cancelAnimationFrame(frame);
            window.clearTimeout(fallback);
        };
    }, [pathname]);

    const ready = useCallback(() => {
        setCovered(false);
    }, []);

    return (
        <PageReadyContext.Provider value={ready}>
            {children}
            <div className={`page-open-curtain${covered ? " is-covered" : ""}`} aria-hidden="true" />
        </PageReadyContext.Provider>
    );
};

/** Wraps the resolved route so the fade starts with the real page. */
export const PageOpenView = ({ children }: { children: ReactNode }) => {
    const ready = useContext(PageReadyContext);

    useLayoutEffect(() => {
        const cancel = ready();
        return () => {
            cancel?.();
        };
    }, [ready]);

    return <div className="page-open-view">{children}</div>;
};

export default PageOpen;
