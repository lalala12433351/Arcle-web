import Seo from "../../components/seo/Seo";
import { arcleFaqs } from "../../content/arcleHome";
import Breadcrumb from "../../components/breadcrumb/Breadcrumb";
import DarkClass from "../../components/classes/DarkClass";
import QuickContact from "../../components/contact/QuickContact";
import FaqV1 from "../../components/faq/FaqV1";
import LayoutV1 from "../../components/layouts/LayoutV1";
import ThemeDark from "../../components/switcher/ThemeDark";

const FaqPage = () => {
    return (
        <>
            <Seo
                title="FAQ | Arcle"
                description="Answers on what Arcle does, where the Bangalore studio works, who owns the accounts, and how engagements run after setup."
                path="/faq"
                jsonLd={{
                    "@type": "FAQPage",
                    mainEntity: arcleFaqs.map((item) => ({
                        "@type": "Question",
                        name: item.question,
                        acceptedAnswer: { "@type": "Answer", text: item.answer },
                    })),
                }}
            />

            <LayoutV1>
                <Breadcrumb title="Frequently Asked Questions" breadCrumb="FAQ" />
                <FaqV1 sectionClass='bg-gray' />
                <QuickContact title='Need' titleBold='Help?' />
                <DarkClass />
                <ThemeDark />
            </LayoutV1>
        </>
    );
};

export default FaqPage;