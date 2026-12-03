"use client";

import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { forwardRef, useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from "react";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    to: string;
    replace?: boolean;
    children?: ReactNode;
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ to, replace, ...rest }, ref) {
    return <NextLink ref={ref} href={to || "/"} replace={replace} {...rest} />;
});

export function useLocation() {
    const pathname = usePathname() || "/";
    return {
        pathname,
        search: "",
        hash: "",
        state: null,
        key: "default",
    };
}

export function useNavigate() {
    const router = useRouter();
    return (to: string | number, options?: { replace?: boolean }) => {
        if (typeof to === "number") {
            if (to < 0) router.back();
            else router.forward();
            return;
        }
        if (options?.replace) router.replace(to);
        else router.push(to);
    };
}

function paramsFromPath(pathname: string): Record<string, string | undefined> {
    const patterns: Array<[RegExp, string]> = [
        [/^\/projects?\/([^/]+)$/, "slug"],
        [/^\/services\/([^/]+)$/, "slug"],
        [/^\/team-details(?:-light)?\/([^/]+)$/, "id"],
        [/^\/project-details(?:-light)?\/([^/]+)$/, "id"],
        [/^\/service-details(?:-light)?\/([^/]+)$/, "id"],
        [/^\/blog-single(?:-with-sidebar)?(?:-light)?\/([^/]+)$/, "id"],
    ];

    for (const [pattern, key] of patterns) {
        const match = pathname.match(pattern);
        if (match) return { [key]: decodeURIComponent(match[1]) };
    }

    return {};
}

export function useParams<T extends Record<string, string | undefined> = Record<string, string | undefined>>(): T {
    const pathname = usePathname() || "/";
    return paramsFromPath(pathname) as T;
}

export function Navigate({ to, replace = false }: { to: string; replace?: boolean }) {
    const router = useRouter();

    useEffect(() => {
        if (replace) router.replace(to);
        else router.push(to);
    }, [replace, router, to]);

    return null;
}

export function useSearchParams(): [URLSearchParams] {
    const pathname = usePathname();
    const [search, setSearch] = useState("");

    useEffect(() => {
        setSearch(window.location.search);
    }, [pathname]);

    return [new URLSearchParams(search.startsWith("?") ? search.slice(1) : search)];
}
