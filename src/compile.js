import compiler from "sjpp-compiler"
import parser from "sjpp-parser"

const compileSJPP = async (code, settings) => {
    const comp = new compiler(settings)
    const parsed = await parser.parse(code)
    const res = await comp.compile(parsed)
    return res
}

export {
    compileSJPP as default
}
