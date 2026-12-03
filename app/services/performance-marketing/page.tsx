import PerformanceMarketingPage from "@/views/servicesPages/PerformanceMarketingPage";
import PublicDocument from "@/components/seo/PublicDocument";
import { pageMetadata, performanceCopy } from "@/content/pageMeta";

export const metadata = pageMetadata(performanceCopy);

export default function Page() {
    return (
        <PublicDocument copy={performanceCopy}>
            <PerformanceMarketingPage />
        </PublicDocument>
    );
}
