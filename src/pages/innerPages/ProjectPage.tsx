import { useLocation } from "react-router-dom";
import Seo from "../../components/seo/Seo";
import LayoutV1 from "../../components/layouts/LayoutV1";
import ProjectHeroVideo from "../../components/project/ProjectHeroVideo";
import ThemeDark from "../../components/switcher/ThemeDark";

const ProjectPage = () => {
    const { pathname } = useLocation();

    return (
        <>
            <Seo
                title="Work | Arcle"
                description="Selected work from Arcle: performance marketing, SEO, websites and films for brands including Kite Aviation, Design Arc Interiors, Mirai and Direct Keys."
                path={pathname === "/projects" ? "/projects" : "/project"}
            />

            <LayoutV1>
                <ProjectHeroVideo />
                <ThemeDark />
            </LayoutV1>
        </>
    );
};

export default ProjectPage;