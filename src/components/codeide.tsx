import Editor from "@monaco-editor/react"
import { useState, useRef, useEffect } from "react"
import { Play, Square, Trash2 } from "lucide-react"

//prop allows for passing info from one component to another
type CodeEditorProps = {
    // receives code stored in selected tab
    content: string
    //receives function that updates stored code and doesnt have required return val
    onChange: (value: string) => void
}

function CodeIDE({content, onChange}:CodeEditorProps) {


    //stores python output
    const [output, setOutput] = useState("")
    // check if python is running
    const [isRunning, setIsRunning] = useState(false)
    // determines whether tp highlight errors red
    const [hasError, setHasError] = useState(false)
    // stores running web worker
    const workerRef = useRef<Worker | null>(null)
    // stores execution timer
    const timeoutRef = useRef<number | null>(null)

    function clearAll() {
        workerRef.current?.terminate()
        workerRef.current = null

        if (timeoutRef.current !== null) {
            window.clearTimeout(timeoutRef.current)
            timeoutRef.current = null
        }
        setIsRunning(false)
    }

    function runCode() {

        // if program already running exit function
        if (isRunning) return

        setOutput("Running Python...")
        setIsRunning(true)
        setHasError(false)

        // creates web worker with type module allowing it to use import statement for pyodide
        const worker = new Worker("/runPython.js", {
            type: "module"
        })
        workerRef.current = worker

        //listens for message from runpython.js
        worker.onmessage = (event) => {

            if (workerRef.current !== worker) return

            //displays output or prog has finished if there is nothing to print
            setOutput(event.data.output || "Program has finished.")
            //reverses success boolean
            setHasError(!event.data.success)

            clearAll()
        }

        worker.onerror = (error) => {

            if (workerRef.current !== worker) return

            setOutput(error.message || "Failed to load Python.")
            setHasError(true)

            clearAll()
        }

        // runs the timeout after 30 seconds so it doesnt run forever
        timeoutRef.current = window.setTimeout(() => {

            if (workerRef.current !== worker) return

            clearAll()
            setOutput("Execution stopped: time limit exceeded.")
            setHasError(true)

        }, 30000)

        // uses content prop and sends current files code to worker
        worker.postMessage(content)
    }

    function stopCode() {

        clearAll()

        setOutput("Program stopped.")
        setHasError(false)
    }

    useEffect(() => {
        return () => {
            workerRef.current?.terminate()
            if (timeoutRef.current !== null) {
                window.clearTimeout(timeoutRef.current)
            }
        }
    }, [])

    return(
        <div className="code_ide">

            <div className="editor_toolbar">
                <span>Python</span>

                {/* check if isRunning dhow the stop button otherwise show the run button */}
                {isRunning ? (
                    <button
                        className="stop_button"
                        onClick={stopCode}
                    >
                        <Square size={16} fill="currentColor" />
                        Stop
                    </button>
                ) : (
                    <button
                        className="run_button"
                        onClick={runCode}
                    >
                        <Play size={16} fill="currentColor" />
                        Run
                    </button>
                )}
            </div>

            <Editor 
                height="250px"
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

            {/* creates the output console underneath the IDE*/}
            <div className="output_console">
                <div className="console_header">
                    <span>Output</span>
                    {/* clears the output section*/}
                    <button
                        className="clear_console"
                        onClick={() => setOutput("")}
                        aria-label="Clear console"
                        title="Clear console"
                    >
                        <Trash2 size={16} />
                    </button>

                </div>
                {/* uses preformatted text to preserve spaces, indents ect so outputs are
                    in order of where they are in the code*/}
                {/* if haserror uses the output_error css (red text) elseuses output_text (grey text)*/}
                <pre className={hasError ? "output_error" : "output_text"}>
                    {output}
                </pre>

            </div>

        </div>
    )
}

export default CodeIDE