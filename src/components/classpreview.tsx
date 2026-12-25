import { SquareCode, Plus, X, CodeXml, Pencil, NotebookPen } from "lucide-react"
{/* react allows the component to remember and update information using usestate*/}
import { useState } from "react"
import CodeIDE from "./codeide"

{/* */}
{/* defines a structure that every tab must follow (similiar to struct in css)*/}
type Tab = {
    id: number
    name: string
    type: "code" | "whiteboard" | "notes"
    content: string
}

function ClassPreview(){
    {/* creates one array of all tabs with each object representing its own page in preview*/}
    const [tabs, setTabs] = useState<Tab[]>([
        // each element is an object containing an id, name and a type determined by what it displays
        { id: 1, name: "main.py", type: "code", content: 'print("Hello World")' },
        { id: 2, name: "Whiteboard", type: "whiteboard", content: ""},
        { id: 3, name: "Notes", type: "notes" ,content: ""}
    ])
    {/* creates a constant that stores the currently selected id / active tab, changes the selected tab id and sets the init value to 1*/}
    const [activeTab, setActiveTab] = useState(1)

    {/*keeps track of which tab is being renamed, null is no tab */}
    const [editTab, setEditTab] = useState<number | null>(null)

    {/*determines if dropdown is visible initially false */}
    const [showMenu, setShowMenu] = useState(false)

    {/* find searches through the array and finds teh first object that satisfies the conditions*/}
    const currentTab = tabs.find((tab) => tab.id === activeTab)

    function addTab(type: Tab["type"], name: string){
            const newTab: Tab = {
            //uses current time as simple identifier for new created tabs in our local preview
            id: Date.now(),
            name: name,
            type: type,
            content: ""
        }

        {/* creates new set tabs array containing all existing tabs (...) + new one*/}
        setTabs([...tabs, newTab])
        setActiveTab(newTab.id)
        setShowMenu(false)
    }

    {/* accepts id as parameter of tab to close*/}
    function closeTab(id: number) {
        {/* filter goes through array and makes new array containing everything that meets condition*/}
        const remainingTabs = tabs.filter((tab) => tab.id !== id)

        {/* updates react state so interface only shows remaining tabs*/}
        setTabs(remainingTabs)

        {/* checks if tab your closing is the on you are viewing*/}
        if (activeTab === id){
            {/* ?? 0 uses zero if no remaining tabs left prevents error*/}
            setActiveTab(remainingTabs[0]?.id ?? 0)
        }
    }

    function renameTab(id:number, newname: string) {
        // removes white space
        if(newname.trim() !== "") {
            //using map to create updated array of tabs
            const updateTab = tabs.map(
                // if statement that overwrites pages name
                (tab) => tab.id === id
                    ? {...tab, name: newname.trim()}
                    : tab 
                
                )
                setTabs(updateTab)
        }
        setEditTab(null)
    }

    function updateContent(id: number, newcont: string){

        setTabs(
            (previousTabs) => previousTabs.map(
                (tab) => tab.id === id
                    ? {...tab, content: newcont} : tab
    
            )


        )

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

            <div className="tab_bar">

                <div className="class_tabs">
                    {/* .map prodes an array of jsx elements and creates a button for each object (like a for loop)*/}
                    {tabs.map((tab) => (
                        //if activetab == tab.id return active else return tab
                        <div key={tab.id} className={activeTab === tab.id ? "tab active" : "tab"}>

                            
                            {/*if current tab is equal to tab being edited */}
                            {editTab === tab.id ? (

                                <input className="rename_tab" defaultValue={tab.name} autoFocus aria-label="Rename tab"
                                    // event that highlights all text inside input 
                                    onFocus={(e) => e.currentTarget.select()}
                                    // event that saves value when clicked away then calls renametab
                                    onBlur={(e) => renameTab(tab.id, e.currentTarget.value)}
                                    // event that detects key press inside input 
                                    onKeyDown={(e) => {
                                        // enter key triggers blur event
                                        if (e.key === "Enter") {
                                            e.currentTarget.blur()
                                        }

                                        //escape restores original value then triggers blur event so name doesnt change
                                        if (e.key==="Escape") {
                                            e.currentTarget.value = tab.name
                                            e.currentTarget.blur()
                                        }
                                    }}
                                />

                        // : means otherwise
                        ) : (


                            <button
                                className="tab_name"
                                onClick={() => setActiveTab(tab.id)}
                                onDoubleClick={() => setEditTab(tab.id)}
                            >
                                {tab.name}
                            </button>
                        )}

                            <button
                                className="close_tab"
                                onClick={() => closeTab(tab.id)}
                                //implemented an accessible feature for anyone using a screen reader so they know what the X symbol means
                                aria-label={"Close " + tab.name}
                            >
                                <X size={15} />
                            </button>
                        </div>
                    ))}
            </div>
                
                <div className="addtab_container"
                    onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget)){
                            setShowMenu(false)
                        }
                    }}
                    onKeyDown={(e) => {
                        if (e.key === "Escape") {
                            setShowMenu(false)
                        }
                    }}
                >
                    <button
                        className="add_tab"
                        onClick={() => setShowMenu(!showMenu)}
                        //implemented an accessible feature for anyone using a screen reader so they know what the + symbol means
                        aria-label="Add tab"
                        aria-expanded = {showMenu}
                        title="Add tab"
                    >
                        <Plus size={20} />
                    </button>


                    {/*shows each type in dropdown */}
                    {showMenu && (
                        <div className="dropdown">
                            <button onClick={() => addTab("code", "untitled.py")}>
                                <CodeXml size={18} />
                                Code Editor
                            </button>

                            <button onClick={() => addTab("whiteboard", "Whiteboard")}>
                                <Pencil size={18} />
                                Whiteboard
                            </button>

                            <button onClick={() => addTab("notes", "Notes")}>
                                <NotebookPen size={18} />
                                Notes
                            </button>


                        </div>
                    )}
                
                    
                </div>

            </div>

            <div className="class_workspace">
                {/*conditions which check which heading should show e.g. active tab is 2 so only whiteboard heading shows */}
                {currentTab?.type === "code" && (
                    <CodeIDE
                        // gives each ide tab a unique id when creating
                        key={currentTab.id}
                        // passes tabs stored code into editor
                        content={currentTab.content}
                        // calls updatecontent function everytime something is typed into tab
                        onChange={(value) => updateContent(currentTab.id,value)}
                    
                    
                    />
                    
                )}
                {/* ?. prevents error if .find cant find matching tab */}
                {currentTab?.type === "whiteboard" && <h2>Whiteboard</h2>}

                {currentTab?.type === "notes" && <h2>Notes</h2>}
                
            </div>

        </section>
    )

}

export default ClassPreview