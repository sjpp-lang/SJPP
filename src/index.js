import compiler from "sjpp-compiler"
import parser from "sjpp-parser"
import compileSJPP from "./compile.js"
import runSJPP, {customRun} from "./run.js"

const SJPP = {
    compiler,
    parser,
    run: runSJPP,
    compile: compileSJPP,
    customRun: customRun
}

export default SJPP