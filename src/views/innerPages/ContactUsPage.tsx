"use client";

import ContactStudio from "../../components/contact/ContactStudio";
import LayoutV1 from "../../components/layouts/LayoutV1";
import ThemeDark from "../../components/switcher/ThemeDark";

const ContactUsPage = () => {
    return (
        <>
            <LayoutV1>
                <ContactStudio />
                <ThemeDark />
            </LayoutV1>
        </>
    );
};

export default ContactUsPage;
