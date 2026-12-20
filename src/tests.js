import SJPP from "./index.js"

console.log(await SJPP.run(`
#install console as console

try {
    throw new ConstError("не трогай констату")
} catch e {
    console_log(typeof(e))
    console_log(e.value.message)
    console_log(e.value.type)
}
`, { enableConsole: true, customConsole: false }))