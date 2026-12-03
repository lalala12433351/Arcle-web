import { notFound } from "next/navigation";
import ProjectWorkDetailPage from "@/views/innerPages/ProjectWorkDetailPage";
import PublicDocument from "@/components/seo/PublicDocument";
import { pageMetadata, workMeta, workStaticSlugs } from "@/content/pageMeta";

export const dynamicParams = false;

export function generateStaticParams() {
    return workStaticSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const copy = workMeta(slug);
    if (!copy) return {};
    return pageMetadata(copy);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const copy = workMeta(slug);
    if (!copy) notFound();
    return (
        <PublicDocument copy={copy}>
            <ProjectWorkDetailPage />
        </PublicDocument>
    );
}
