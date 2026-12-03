import type { Metadata, Viewport } from "next";
import { SITE_ORIGIN, siteIdentity } from "@/content/siteIdentity";
import Providers from "./providers";
import "bootstrap/dist/css/bootstrap.min.css";
import "swiper/css/bundle";
import "react-toastify/dist/ReactToastify.css";
import "react-modal-video/css/modal-video.css";
import "react-photo-view/dist/react-photo-view.css";
import "react-circular-progressbar/dist/styles.css";
import "animate.css";
import "@/index.css";
import "@/assets/css/font-awesome.css";
import "@/assets/css/flaticon-set.css";
import "@/assets/css/helper.css";
import "@/assets/css/unit-test.css";
import "@/assets/css/validnavs.css";
import "@/assets/css/style.css";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_ORIGIN),
    title: "Digital Marketing Agency in India | Arcle",
    description: siteIdentity.description,
    icons: { icon: "/assets/img/favicon.png?v=arcle" },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap" />
            </head>
            <body>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
