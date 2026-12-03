import type { ReactNode } from "react";
import JsonLd from "./JsonLd";
import type { PageCopy } from "@/content/pageMeta";

const PublicDocument = ({ copy, children }: { copy: PageCopy; children: ReactNode }) => {
    return (
        <>
            <JsonLd title={copy.title} description={copy.description} path={copy.path} jsonLd={copy.jsonLd} />
            {children}
        </>
    );
};

export default PublicDocument;
