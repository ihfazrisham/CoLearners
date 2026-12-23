import { ArrowRight } from "lucide-react"

function Intro() {
    return(
        <section className="intro">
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