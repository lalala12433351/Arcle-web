import Seo from "../../components/seo/Seo";
import ContactStudio from "../../components/contact/ContactStudio";
import LayoutV1 from "../../components/layouts/LayoutV1";
import ThemeDark from "../../components/switcher/ThemeDark";

const ContactUsPage = () => {
    return (
        <>
            <Seo
                title="Contact | Arcle"
                description="Talk to Arcle Technologies LLP in Bangalore about a free growth audit."
                path="/contact-us"
            />

            <LayoutV1>
                <ContactStudio />
                <ThemeDark />
            </LayoutV1>
        </>
    );
};

export default ContactUsPage;
