import ServicesPage from "@/views/servicesPages/ServicesPage";
import PublicDocument from "@/components/seo/PublicDocument";
import { pageMetadata, servicesCopy } from "@/content/pageMeta";

export const metadata = pageMetadata(servicesCopy);

export default function Page() {
    return (
        <PublicDocument copy={servicesCopy}>
            <ServicesPage />
        </PublicDocument>
    );
}
