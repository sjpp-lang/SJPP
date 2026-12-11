import compiler from "sjpp-compiler"
import parser from "sjpp-parser"

const runSJPP = async (code, settings) => {
    const comp = new compiler(settings)
    const parsed = await parser.parse(code)
    await comp.exec(parsed)
}

export {
    runSJPP as default
}