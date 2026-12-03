import AboutUsPage from "@/views/innerPages/AboutUsPage";
import PublicDocument from "@/components/seo/PublicDocument";
import { aboutCopy, pageMetadata } from "@/content/pageMeta";

export const metadata = pageMetadata(aboutCopy);

export default function Page() {
    return (
        <PublicDocument copy={aboutCopy}>
            <AboutUsPage />
        </PublicDocument>
    );
}
