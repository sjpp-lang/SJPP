import SJPP from "./index.js"

console.log(await SJPP.run(`
#import write from "console" as w
w("hello from import")

#install console as console
console_log("hello from install")
`, { enableConsole: true, customConsole: false }))