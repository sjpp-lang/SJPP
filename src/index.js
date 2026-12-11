import compiler from "sjpp-compiler"
import parser from "sjpp-parser"
import runSJPP from "./compile.js"

const SJPP = {
    compiler,
    parser,
    run: runSJPP,
    compile: runSJPP
}

export default SJPP