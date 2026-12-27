import compiler from "sjpp-compiler"
import parser from "sjpp-parser"

const customRun = async (code, Compiler = compiler, Parser = parser, settings = {}) => {
    const comp = new Compiler(settings)
    const parsed = await Parser.parse(code)
    return comp.exec(parsed)
}

const runSJPP = (code, settings) => customRun(code, compiler, parser, settings)

export {
    runSJPP as default,
    customRun
}