import Editor from "@monaco-editor/react"

//prop allows for passing info from one component to another
type CodeEditorProps = {
    // receives code stored in selected tab
    content: string
    //receives function that updates stored code and doesnt have required return val
    onChange: (value: string) => void
}

function CodeIDE({content, onChange}:CodeEditorProps) {
    return(
        <div className="code_ide">

            <Editor 
                height="450px"
                defaultLanguage="python"
                value={content}
                //uses value if available or uses empty string
                onChange={(value) => onChange(value ?? "")}
                theme="vs-dark"
                options={{
                    fontSize:16,
                    //disables mini code preview on right
                    minimap:{enabled:false},
                    //shows numbered lines
                    lineNumbers: "on",
                    //resizes editor with container
                    automaticLayout: true,
                    //cant scroll below it
                    scrollBeyondLastLine: false,
                    //sets indent width to 4 spaces
                    tabSize: 4,
                    //space above first line
                    padding: { top: 16 }

                }}
            
            />

        </div>
    )
}

export default CodeIDE