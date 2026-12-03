import { canonicalUrl, organizationJsonLd, webPageJsonLd, websiteJsonLd } from "@/content/siteIdentity";

interface JsonLdProps {
    title: string;
    description: string;
    path: string;
    jsonLd?: object | object[];
}

const serialize = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

const JsonLd = ({ title, description, path, jsonLd }: JsonLdProps) => {
    const url = canonicalUrl(path);
    const extra = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
    const graph = [organizationJsonLd(), websiteJsonLd(), webPageJsonLd(title, description, url), ...extra];

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serialize({ "@context": "https://schema.org", "@graph": graph }) }}
        />
    );
};

export default JsonLd;
