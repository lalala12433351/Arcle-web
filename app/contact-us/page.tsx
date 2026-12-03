import ContactUsPage from "@/views/innerPages/ContactUsPage";
import PublicDocument from "@/components/seo/PublicDocument";
import { contactCopy, pageMetadata } from "@/content/pageMeta";

export const metadata = pageMetadata(contactCopy);

export default function Page() {
    return (
        <PublicDocument copy={contactCopy}>
            <ContactUsPage />
        </PublicDocument>
    );
}
