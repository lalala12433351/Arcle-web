import { Helmet } from "react-helmet-async";
import { canonicalUrl, organizationJsonLd, siteIdentity, webPageJsonLd, websiteJsonLd } from "../../content/siteIdentity";

interface SeoProps {
    title: string;
    description: string;
    path: string;
    jsonLd?: object | object[];
}

const serialize = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

const Seo = ({ title, description, path, jsonLd }: SeoProps) => {
    const url = canonicalUrl(path);
    const extra = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
    const graph = [organizationJsonLd(), websiteJsonLd(), webPageJsonLd(title, description, url), ...extra];

    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={url} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={siteIdentity.ogImage} />
            <meta property="og:type" content="website" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={siteIdentity.ogImage} />
            <script type="application/ld+json">{serialize({ "@context": "https://schema.org", "@graph": graph })}</script>
        </Helmet>
    );
};

export default Seo;
