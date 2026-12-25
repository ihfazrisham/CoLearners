{/* imports pyodid from a CDN (content delivery network) so python doesnt need to be 
    installed on every device, the browser downloads it instead */}
import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs"

// listens for message from webworker (self) and async allows simultaneous operations
self.onmessage = async (event) => {

    // receives code as string and stores output
    const code = event.data
    let output = ""

    // limits output to 10000 char so doesnt consume too much memory
    function limitOutput(text) {
        if (output.length < 10000) {
            output = (output + text + "\n").slice(0, 10000)
        }
    }

    try {
        // await pauses function until python loads
        const pyodide = await loadPyodide({

            // appends all lines python prints to output string
            stdout: limitOutput,
            // stores any diagnostic errors
            stderr: limitOutput
        })

        // allows for running python program
        await pyodide.runPythonAsync(code)

        //sends successful output to React
        self.postMessage({
            success: true,
            output: output
        })

    } catch (error) {

        // sends error back to react
        self.postMessage({
            success: false,
            output: output + String(error)
        })

    }
}