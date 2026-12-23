import { SquareCode, Plus } from "lucide-react"
{/* react allows the component to remember and update information using usestate*/}
import { useState } from "react"

{/* */}
{/* defines a structure that every tab must follow (similiar to struct in css)*/}
type Tab = {
    id: number
    name: string
    type: "code" | "whiteboard" | "notes"
}

function ClassPreview(){
    {/* creates one array of all tabs with each object representing its own page in preview*/}
    const [tabs, setTabs] = useState<Tab[]>([
        // each element is an object containing an id, name and a type determined by what it displays
        { id: 1, name: "main.py", type: "code" },
        { id: 2, name: "Whiteboard", type: "whiteboard" },
        { id: 3, name: "Notes", type: "notes" }
    ])
    {/* creates a constant that stores the currently selected id / active tab, changes the selected tab id and sets the init value to 1*/}
    const [activeTab, setActiveTab] = useState(1)

    {/* find searches through the array and finds teh first object that satisfies the conditions*/}
    const currentTab = tabs.find((tab) => tab.id === activeTab)

    function addTab(){
            const newTab: Tab = {
            //uses current time as simple identifier for new created tabs in our local preview
            id: Date.now(),
            name: "Untitled",
            type: "notes"
        }

        {/* creates new set tabs array containing all existing tabs (...) + new one*/}
        setTabs([...tabs, newTab])
        setActiveTab(newTab.id)
    }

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
                {/* Creates a new tab */}
                <button
                    className="add_tab"
                    onClick={addTab}
                    aria-label="Add tab"
                >
                    <Plus size={20} />
                </button>

            </div>

            <div className="class_workspace">
                {/*conditions which check which heading should show e.g. active tab is 2 so only whiteboard heading shows */}
                {currentTab?.type === "code" && <h2>Code Editor</h2>}
                {/* ?. prevents error if .find cant find matching tab */}
                {currentTab?.type === "whiteboard" && <h2>Whiteboard</h2>}

                {currentTab?.type === "notes" && <h2>Notes</h2>}
                
            </div>

        </section>
    )

}

export default ClassPreview