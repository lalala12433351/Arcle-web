import ProjectPage from "@/views/innerPages/ProjectPage";
import PublicDocument from "@/components/seo/PublicDocument";
import { pageMetadata, projectsCopy } from "@/content/pageMeta";

export const metadata = pageMetadata(projectsCopy);

export default function Page() {
    return (
        <PublicDocument copy={projectsCopy}>
            <ProjectPage />
        </PublicDocument>
    );
}
