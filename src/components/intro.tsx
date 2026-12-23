import { ArrowRight } from "lucide-react"

function Intro() {
    return(
        <section className="intro">

            {/* floating cursors */}
            <div className="cursor cursor_left" aria-hidden="true">
                <span className="cursor_arrow">➤</span>
                <span className="cursor_name">Ihfaz</span>
            </div>

            <div className="cursor cursor_right" aria-hidden="true">
                <span className="cursor_arrow">➤</span>
                <span className="cursor_name">Student</span>
            </div>


            {/* main heading*/}
            <h1>Colearn. <span>Together.</span></h1>

            {/* description */}
            <p>Write, Learn and Talk all in one classroom.</p>
            
            {/* class buttons */}
            <div className = "intro_buttons">
                <button className="create_classroom">
                    Create a Classroom
                    <ArrowRight size={30} />
                </button>

                <button className="join_guest">
                    Join as Guest
                </button>

            </div>


        </section>
    )
}


export default Intro