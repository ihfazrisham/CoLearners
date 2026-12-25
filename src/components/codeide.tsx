import Editor from "@monaco-editor/react"

function CodeIDE() {
    return(
        <div className="code_ide">

            <Editor 
                height="450px"
                defaultLanguage="python"
                defaultValue={'print("Hello World")'}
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