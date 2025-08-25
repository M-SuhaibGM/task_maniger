
import Link from "next/link"
import Logo from "./Logo"
import "./Navbar.css"

const Navbar = () => {
    return (
        <div className="navbar">
            <div className="navbar-container">
                <Link href="/">
                    <Logo />
                </Link>
                <div className="navbar-buttons">

                    <button className="btn btn-primary" >
                        <Link href="/tasks">
                            Get Started free
                        </Link>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Navbar