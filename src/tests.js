import SJPP from "./index.js"

console.log(await SJPP.run(`
#install console as console

try {
    list arr = [1, 2, 3]
    console_log(arr[1])
    console_log(arr[3])
} catch (Error e) {
    console_log(e.type)
    console_log(e.message)
}
console_log(typeof(e))
console_log("program continues")
`, { enableConsole: true, customConsole: false }))