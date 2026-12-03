import type { Metadata } from "next";
import NotFoundPage from "@/views/innerPages/NotFoundPage";

export const metadata: Metadata = {
    title: { absolute: "Page not found | Arcle" },
    robots: { index: false, follow: false },
};

export default function NotFound() {
    return <NotFoundPage />;
}
