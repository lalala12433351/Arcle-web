"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "@/router";
import AboutV7 from "../../components/about/AboutV7";
import FaqV1 from "../../components/faq/FaqV1";
import menuItems from "../../components/infinite-menu/menuItems";
import { useFineDesktopMotion } from "../../hooks/fineDesktopMotion";
import { useSiteTheme } from "../../hooks/useSiteTheme";

const WorkStillGrid = () => (
    <ul className="home-work-grid">
        {menuItems.map((item) => (
            <li key={item.image}>
                <Link to={item.link ?? "/project"}>
                    <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                    <span>{item.title}</span>
                </Link>
            </li>
        ))}
    </ul>
);

const InfiniteMenu = lazy(() => import("../../components/infinite-menu/InfiniteMenu"));

const DeferredInfiniteMenu = () => {
    const frameRef = useRef<HTMLDivElement>(null);
    const [ready, setReady] = useState(false);
    const isDark = useSiteTheme();
    const fine = useFineDesktopMotion();

    useEffect(() => {
        if (!fine) return;
        const node = frameRef.current;
        if (!node) return;

        const nearViewport = () => {
            const rect = node.getBoundingClientRect();
            return rect.bottom > -240 && rect.top < window.innerHeight + 240;
        };

        if (nearViewport()) {
            setReady(true);
            return;
        }

        const reveal = () => {
            if (!nearViewport()) return;
            setReady(true);
            window.removeEventListener("scroll", reveal);
            observer.disconnect();
        };

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            reveal();
        }, { rootMargin: "240px" });
        observer.observe(node);
        window.addEventListener("scroll", reveal, { passive: true });
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", reveal);
        };
    }, [fine]);

    if (!fine) {
        return (
            <div className="home-work-menu home-work-menu--still">
                <WorkStillGrid />
            </div>
        );
    }

    return (
        <div ref={frameRef} className="home-work-menu">
            {ready && (
                <Suspense fallback={null}>
                    <InfiniteMenu
                        items={menuItems}
                        count={48}
                        tileSize={0.63}
                        roundness={0.2}
                        zoom={1.65}
                        pullBack={1}
                        stretch={0.6}
                        inertia={0.6}
                        autoplay={3}
                        grayscale={true}
                        dim={0.5}
                        intro={true}
                        showInfo={true}
                        theme={isDark ? "dark" : "light"}
                        accentColor="#236BFF"
                        backgroundColor={isDark ? "#0e0f11" : "#ffffff"}
                    />
                </Suspense>
            )}
        </div>
    );
};
import FooterV1 from "../../components/footer/FooterV1";
import HeaderV1 from "../../components/header/HeaderV1";
import AboutCrew from "../../components/about/AboutCrew";
import WhatWeDoSequence from "../../components/services/WhatWeDoSequence";
import ThemeDark from "../../components/switcher/ThemeDark";
import WhyChooseV1 from "../../components/whyChoose/WhyChooseV1";
import { ParallaxComponent } from "@/components/ui/parallax-scrolling";
import IndustriesVideo from "../../components/videos/IndustriesVideo";
import GrowthTogetherVideo from "../../components/videos/GrowthTogetherVideo";
import ClientRoster from "../../components/clients/ClientRoster";
import { arcleMeta } from "../../content/arcleHome";

const Home1 = () => {
    return (
        <>
            <div className="smooth-scroll-container">
                <HeaderV1 onDarkHero />
                <div className="home-flow">
                    <ParallaxComponent
                        eyebrow="AI-powered digital marketing — India"
                        title={arcleMeta.headline}
                        body={arcleMeta.heroParagraphs[0]}
                        primaryCta={{ label: "Start a project", href: "/contact-us" }}
                        secondaryCta={{ label: "Our services", href: "/services" }}
                    />
                    <IndustriesVideo />
                    <AboutV7 />
                    <DeferredInfiniteMenu />
                    <ClientRoster />
                    <WhatWeDoSequence />
                    <AboutCrew />
                    <GrowthTogetherVideo />
                    <WhyChooseV1 sectionClass="default-padding" />
                    <FaqV1 hasTitle={true} />
                    <FooterV1 />
                </div>
                <ThemeDark />
            </div>
        </>
    );
};

export default Home1;
