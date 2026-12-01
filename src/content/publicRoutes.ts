import { services } from "./arcleHome";
import { servicePath } from "./serviceSlug";
import { works } from "./works";

const staticPaths = [
    "/",
    "/services",
    "/project",
    "/projects",
    "/about-us",
    "/contact-us",
    "/faq",
    "/privacy",
    "/terms",
    "/design-arc-interiors",
];

export const servicePaths = services.map((service) => servicePath(service.title));

export const workPaths = works.flatMap((work) => [`/project/${work.slug}`, `/projects/${work.slug}`]);

export const publicPaths = [...staticPaths, ...servicePaths, ...workPaths];

const publicPathSet = new Set(publicPaths);

export const isPublicPath = (pathname: string) => {
    const path = pathname.split("?")[0].replace(/\/+$/, "") || "/";
    return publicPathSet.has(path);
};
