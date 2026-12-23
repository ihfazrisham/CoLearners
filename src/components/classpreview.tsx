import {SquareCode} from "lucide-react"
{/* react allows the component to remember and update information using usestate*/}
import { useState } from "react"

function ClassPreview(){
    {/* creates tabs for each page in preview*/}
    const tabs = [
        // each element is an object containing an id, name and a type determined by what it displays
        { id: 1, name: "main.py", type: "code" },
        { id: 2, name: "Whiteboard", type: "whiteboard" },
        { id: 3, name: "Notes", type: "notes" }
    ]
    {/* creates a constant that stores the currently selected id / active tab, changes the selected tab id and sets the init value to 1*/}
    const [activeTab, setActiveTab] = useState(1)

    return(
        <section className="classpreview" id="classroom">

            <div className = "class_header">

                <div className = "class_info">
                    <span className ="classroom_logo"><SquareCode/></span>
                    <div className="status_dot"></div>
                    <h3>Learn Python</h3>
                </div>
                <div className = "class_controls">
                    <button>Invite</button>
                    <button>Settings</button>
                </div>
            </div>

            <div className="class_tabs">
                {/* .map prodes an array of jsx elements and creates a button for each object (like a for loop)*/}
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        
                        //if activetab == tab.id return active else return tab
                        className={activeTab === tab.id ? "tab active" : "tab"}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.name}
                    </button>
                ))}

            </div>

            <div className="class_workspace">
                {/*conditions which check which heading should show e.g. active tab is 2 so only whiteboard heading shows */}
                {activeTab === 1 && <h2>Code Editor</h2>}

                {activeTab === 2 && <h2>Whiteboard</h2>}

                {activeTab === 3 && <h2>Notes</h2>}
                
            </div>

        </section>
    )

}

export default ClassPreview