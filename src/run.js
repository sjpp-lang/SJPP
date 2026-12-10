import compiler from "sjpp-compiler"
import parser from "sjpp-parser"

const runSJPP = async (code, settings) => {
    const comp = new compiler(settings)
    const parsed = await parser.parse(code)
    const res = await comp.exec(parsed)
    return res
}

export {
    runSJPP as default
}
