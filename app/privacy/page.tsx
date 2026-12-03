import { PrivacyPage } from "@/views/innerPages/LegalPage";
import PublicDocument from "@/components/seo/PublicDocument";
import { pageMetadata, privacyCopy } from "@/content/pageMeta";

export const metadata = pageMetadata(privacyCopy);

export default function Page() {
    return (
        <PublicDocument copy={privacyCopy}>
            <PrivacyPage />
        </PublicDocument>
    );
}
