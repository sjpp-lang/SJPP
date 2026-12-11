import SJPP from "./index.js"

console.log(await SJPP.run(`
#install console as io

io_log("console works")
io_warn("this is a warning")
io_error("this is an error")

int i = 1
while (i <= 3) {
    io_log("loop iteration")
    i++
}
`, { enableConsole: true, customConsole: false }))