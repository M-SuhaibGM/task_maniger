// components/Logo.js
import Image from "next/image"
import "./Logo.css"

const Logo = () => {
    return (
        <div className="logo-container">
            <Image
                src="/logo.svg"
                alt="logo"
                height={30}
                width={30}
                className="logo-image"
            />
            <p className="logo-text">
                
                Taskify
            </p>
        </div>
    )
}

export default Logo