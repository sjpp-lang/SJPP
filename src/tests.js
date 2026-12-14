import SJPP from "./index.js"

console.log(await SJPP.run(`
#install cast as cast
#install console as console

int8 x = 100
int8 y = 200
console_log(x + y)
console_log(typeof(x + y))
console_log(typeof(y - x))
`, { enableConsole: true, customConsole: false }))