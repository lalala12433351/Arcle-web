"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { HelmetProvider } from "react-helmet-async";
import CursorEffect from "@/components/animation/CursorEffect";
import ErrorBoundary from "@/components/error/ErrorBoundary";
import Dependency from "@/components/utilities/Dependency";
import PageOpen, { PageOpenView } from "@/components/utilities/PageOpen";
import RoutesScrollToTop from "@/components/utilities/RoutesScrollToTop";

const PageFrame = ({ children }: { children: ReactNode }) => {
    const pathname = usePathname() || "/";

    return (
        <>
            <CursorEffect />
            <PageOpenView key={pathname}>{children}</PageOpenView>
        </>
    );
};

const Providers = ({ children }: { children: ReactNode }) => {
    useEffect(() => {
        void import("bootstrap/dist/js/bootstrap.bundle.js");
    }, []);

    return (
        <ErrorBoundary fallback={<h1>Something went wrong.</h1>}>
            <HelmetProvider>
                <RoutesScrollToTop />
                <PageOpen>
                    <PageFrame>{children}</PageFrame>
                </PageOpen>
                <Dependency />
            </HelmetProvider>
        </ErrorBoundary>
    );
};

export default Providers;
