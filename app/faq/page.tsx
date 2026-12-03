import FaqPage from "@/views/innerPages/FaqPage";
import PublicDocument from "@/components/seo/PublicDocument";
import { faqCopy, pageMetadata } from "@/content/pageMeta";

export const metadata = pageMetadata(faqCopy);

export default function Page() {
    return (
        <PublicDocument copy={faqCopy}>
            <FaqPage />
        </PublicDocument>
    );
}
