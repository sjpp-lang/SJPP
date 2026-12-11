import compiler from "sjpp-compiler"
import parser from "sjpp-parser"
import runSJPP from "./run.js"

const SJPP = {
    compiler,
    parser,
    run: runSJPP
}

export default SJPP