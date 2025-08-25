
import Logo from "./Logo"
import "./Footer.css"

const Footer = () => {
    return (
        <div className="footer">
            <div className="footer-container">
                <Logo />
                <div className="footer-buttons">
                    <button className="footer-btn">
                        Privacy Policy
                    </button>
                    <button className="footer-btn">
                        Term of Service
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Footer