import DesignArcInteriorsPage from "@/views/innerPages/DesignArcInteriorsPage";
import PublicDocument from "@/components/seo/PublicDocument";
import { designArcCopy, pageMetadata } from "@/content/pageMeta";

export const metadata = pageMetadata(designArcCopy);

export default function Page() {
    return (
        <PublicDocument copy={designArcCopy}>
            <DesignArcInteriorsPage />
        </PublicDocument>
    );
}
