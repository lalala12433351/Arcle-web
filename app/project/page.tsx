import ProjectPage from "@/views/innerPages/ProjectPage";
import PublicDocument from "@/components/seo/PublicDocument";
import { pageMetadata, projectCopy } from "@/content/pageMeta";

export const metadata = pageMetadata(projectCopy);

export default function Page() {
    return (
        <PublicDocument copy={projectCopy}>
            <ProjectPage />
        </PublicDocument>
    );
}
