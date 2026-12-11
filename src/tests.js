import SJPP from "./index.js"

console.log(await SJPP.run(`
#install console as io

int x = 7
bool ok = (x > 5 and x < 10) or not (x == 42)

if (ok) {
    io_log("logic works")
}

if (not false) {
    io_log("not works")
}

if (!(x == 42)) {
    io_log("bang works")
}
`, { enableConsole: true, customConsole: false }))