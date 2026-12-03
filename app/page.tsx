import Home1 from "@/views/homePages/Home1";
import PublicDocument from "@/components/seo/PublicDocument";
import { homeCopy, pageMetadata } from "@/content/pageMeta";

export const metadata = pageMetadata(homeCopy);

export default function Page() {
    return (
        <PublicDocument copy={homeCopy}>
            <Home1 />
        </PublicDocument>
    );
}
