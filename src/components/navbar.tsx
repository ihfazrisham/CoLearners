{/* imports the squarecode icon from lucide for website logo */}
import {SquareCode} from "lucide-react"

function Navbar(){
    return (
        <nav className = "navbar">
            {/* page title*/}
            <div className="nav_logo">
                {/* initialises the squarecode icon attributes */}
                <SquareCode size={36} color="#0088ff" strokeWidth={3} />
                <h2>colearners</h2>
            </div>
            {/* links in nav bar*/}
            <div className = "nav_links">
                <a href = "#classroom">Classroom</a>
                <a href = "#tutorial">How it works.</a>
            </div>
            {/* login or get started (register / join as guest)*/}
            <div className = "nav_buttons">
                <button className = "login">Log in</button>
                <button className = "getstarted">Get Started</button>
            </div>
        </nav>
    )
}

export default Navbar