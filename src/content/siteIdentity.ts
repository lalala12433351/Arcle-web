import { arcleMeta } from "./arcleHome";

export const SITE_ORIGIN = "https://arcle.in";

export const siteIdentity = {
    name: "Arcle",
    legalName: "Arcle Technologies LLP",
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/assets/img/logo.png`,
    ogImage: `${SITE_ORIGIN}/og.jpg`,
    description: arcleMeta.description,
    email: "info@arcle.in",
    telephone: "+91-9606352255",
    foundingDate: "2026",
    dateModified: "2026-12-01",
    address: {
        streetAddress: "No.71/2, 71/2A, 3rd floor, SVR Building, HSR Layout",
        addressLocality: "Bangalore",
        addressRegion: "Karnataka",
        postalCode: "560102",
        addressCountry: "IN",
    },
    founders: [
        { name: "Faisal", jobTitle: "Founder" },
        { name: "Libin Johnson", jobTitle: "Founder & Digital Head" },
        { name: "Sanjay GS", jobTitle: "Founder & SEO Head" },
    ],
    sameAs: [] as string[],
};

export const canonicalUrl = (path: string) => {
    if (path === "/" || path === "") return `${SITE_ORIGIN}/`;
    const normalized = path.startsWith("/") ? path : `/${path}`;
    return `${SITE_ORIGIN}${normalized}`;
};

export const organizationId = `${SITE_ORIGIN}/#organization`;
export const websiteId = `${SITE_ORIGIN}/#website`;

export const organizationJsonLd = () => {
    const org: Record<string, unknown> = {
        "@type": "Organization",
        "@id": organizationId,
        name: siteIdentity.name,
        legalName: siteIdentity.legalName,
        url: siteIdentity.url,
        logo: siteIdentity.logo,
        description: siteIdentity.description,
        email: siteIdentity.email,
        telephone: siteIdentity.telephone,
        foundingDate: siteIdentity.foundingDate,
        address: {
            "@type": "PostalAddress",
            ...siteIdentity.address,
        },
        founder: siteIdentity.founders.map((person) => ({
            "@type": "Person",
            name: person.name,
            jobTitle: person.jobTitle,
        })),
    };

    if (siteIdentity.sameAs.length > 0) {
        org.sameAs = siteIdentity.sameAs;
    }

    return org;
};

export const websiteJsonLd = () => ({
    "@type": "WebSite",
    "@id": websiteId,
    url: siteIdentity.url,
    name: siteIdentity.name,
    description: siteIdentity.description,
    publisher: { "@id": organizationId },
    inLanguage: "en",
});

export const webPageJsonLd = (title: string, description: string, url: string) => ({
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    dateModified: siteIdentity.dateModified,
    isPartOf: { "@id": websiteId },
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    about: { "@id": organizationId },
    inLanguage: "en",
});
