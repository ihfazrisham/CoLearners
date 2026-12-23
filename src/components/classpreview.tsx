import {SquareCode} from "lucide-react"

function ClassPreview(){
    return(
        <section className="classpreview" id="classroom">

            <div className = "class_header">

                <div className = "class_info">
                    <span className ="classroom_logo"><SquareCode size={36} color="#0088ff" strokeWidth={3} /></span>
                    <div className="status_dot"></div>
                    <h3>Learn Python</h3>
                </div>
                <div className = "class_controls">
                    <button>Invite</button>
                    <button>Settings</button>
                </div>
            </div>

            <div className="class_workspace">
                
            </div>

        </section>
    )

}

export default ClassPreview