import { Link } from "@/router";

const twitter = "/assets/img/icon/twitter.png";
const SocialShareV3 = () => {
    return (
        <>
            <li>
                <Link className="facebook" to="https://www.facebook.com/" target="_blank">
                    <i className="fab fa-facebook-f" />
                </Link>
            </li>
            <li>
                <Link className="twitter" to="https://www.x.com" target="_blank">
                    <img src={twitter} alt="Image Not Found" />
                </Link>
            </li>
            <li>
                <Link className="linkedin" to="https://www.pinterest.com/" target="_blank">
                    <i className="fab fa-pinterest-p" />
                </Link>
            </li>
            <li>
                <Link className="linkedin" to="https://www.linkedin.com/" target="_blank">
                    <i className="fab fa-linkedin-in" />
                </Link>
            </li>
        </>
    );
};

export default SocialShareV3;