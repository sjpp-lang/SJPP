import SJPP from "./index.js"

console.log(await SJPP.run(`
#install console as console

object a = { x: 1 }
object b = { age: 300 }

a.x = a.x + 41
console_log(a.x, b.age)
`, { enableConsole: true, customConsole: false }))