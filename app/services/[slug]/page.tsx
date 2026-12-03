import { notFound } from "next/navigation";
import ServiceSlugPage from "@/views/servicesPages/ServiceSlugPage";
import PublicDocument from "@/components/seo/PublicDocument";
import { pageMetadata, serviceMeta, serviceStaticSlugs } from "@/content/pageMeta";

export const dynamicParams = false;

export function generateStaticParams() {
    return serviceStaticSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const copy = serviceMeta(slug);
    if (!copy) return {};
    return pageMetadata(copy);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const copy = serviceMeta(slug);
    if (!copy) notFound();
    return (
        <PublicDocument copy={copy}>
            <ServiceSlugPage />
        </PublicDocument>
    );
}
