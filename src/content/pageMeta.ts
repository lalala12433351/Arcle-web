import type { Metadata } from "next";
import ServicesV1Data from "@/assets/jsonData/services/ServicesV1Data.json";
import { arcleFaqs, arcleMeta, services } from "./arcleHome";
import { perfMeta } from "./performanceMarketing";
import { canonicalUrl, siteIdentity } from "./siteIdentity";
import { serviceSlug } from "./serviceSlug";
import { getWorkBySlug, works } from "./works";

export interface PageCopy {
    title: string;
    description: string;
    path: string;
    jsonLd?: object | object[];
}

export const faqJsonLd = (items: { question: string; answer: string }[]) => ({
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
});

export const pageMetadata = (copy: PageCopy): Metadata => {
    const url = canonicalUrl(copy.path);
    return {
        title: { absolute: copy.title },
        description: copy.description,
        alternates: { canonical: url },
        openGraph: {
            title: copy.title,
            description: copy.description,
            url,
            images: [siteIdentity.ogImage],
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: copy.title,
            description: copy.description,
            images: [siteIdentity.ogImage],
        },
    };
};

export const homeCopy: PageCopy = {
    title: arcleMeta.title,
    description: arcleMeta.description,
    path: "/",
    jsonLd: faqJsonLd(arcleFaqs),
};

export const servicesCopy: PageCopy = {
    title: "Services | Arcle",
    description: "Performance marketing, SEO, social, websites, apps and creative from one Arcle team in Bangalore.",
    path: "/services",
};

export const performanceCopy: PageCopy = {
    title: perfMeta.title,
    description: perfMeta.description,
    path: "/services/performance-marketing",
};

const workDescription =
    "Selected work from Arcle: performance marketing, SEO, websites and films for brands including Kite Aviation, Design Arc Interiors, Mirai and Direct Keys.";

export const projectCopy: PageCopy = {
    title: "Work | Arcle",
    description: workDescription,
    path: "/project",
};

export const projectsCopy: PageCopy = {
    title: "Work | Arcle",
    description: workDescription,
    path: "/projects",
};

export const aboutCopy: PageCopy = {
    title: "About Arcle | Digital Marketing Agency in Bangalore",
    description:
        "Arcle Technologies LLP is a digital marketing and technology company in Bangalore. One team for strategy, creative, search, ads and product.",
    path: "/about-us",
};

export const contactCopy: PageCopy = {
    title: "Contact | Arcle",
    description: "Talk to Arcle Technologies LLP in Bangalore about a free growth audit.",
    path: "/contact-us",
};

export const faqCopy: PageCopy = {
    title: "FAQ | Arcle",
    description:
        "Answers on what Arcle does, where the Bangalore studio works, who owns the accounts, and how engagements run after setup.",
    path: "/faq",
    jsonLd: faqJsonLd(arcleFaqs),
};

export const privacyCopy: PageCopy = {
    title: "Privacy Policy | Arcle",
    description: "How Arcle Technologies LLP handles information shared through this website.",
    path: "/privacy",
};

export const termsCopy: PageCopy = {
    title: "Terms of Use | Arcle",
    description: "Terms for using the Arcle Technologies LLP website.",
    path: "/terms",
};

export const designArcCopy: PageCopy = {
    title: "Design Arc Interiors | Arcle",
    description: "Design Arc Interiors is a Bangalore commercial interior studio. Arcle built its search presence, website and lead generation.",
    path: "/design-arc-interiors",
};

export const serviceStaticSlugs = () => {
    const slugs = new Set<string>();
    for (const service of services) slugs.add(serviceSlug(service.title));
    for (const service of ServicesV1Data) slugs.add(serviceSlug(service.title));
    slugs.delete("performance-marketing");
    return [...slugs];
};

export const serviceMeta = (slug: string): PageCopy | null => {
    const slugKey = decodeURIComponent(slug).toLowerCase();
    if (slugKey === "performance-marketing") return performanceCopy;
    const fromList = ServicesV1Data.find((service) => serviceSlug(service.title) === slugKey);
    const fromCatalog = services.find((service) => serviceSlug(service.title) === slugKey);
    if (!fromList && !fromCatalog) return null;
    const title = fromList?.title ?? fromCatalog?.title ?? "Services";
    const description = fromCatalog?.summary || fromList?.text || "Digital marketing services from Arcle in Bangalore.";
    return {
        title: `${title} | Arcle`,
        description,
        path: `/services/${slugKey}`,
    };
};

export const workStaticSlugs = () => works.map((work) => work.slug);

export const workMeta = (slug: string): PageCopy | null => {
    const work = getWorkBySlug(decodeURIComponent(slug));
    if (!work) return null;
    return {
        title: `${work.name} | Arcle`,
        description: work.summary,
        path: `/project/${work.slug}`,
    };
};
