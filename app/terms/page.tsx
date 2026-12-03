import { TermsPage } from "@/views/innerPages/LegalPage";
import PublicDocument from "@/components/seo/PublicDocument";
import { pageMetadata, termsCopy } from "@/content/pageMeta";

export const metadata = pageMetadata(termsCopy);

export default function Page() {
    return (
        <PublicDocument copy={termsCopy}>
            <TermsPage />
        </PublicDocument>
    );
}
