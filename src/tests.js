import SJPP from "./index.js"

console.log(await SJPP.run(`
#install console as io

event test {
    io_log("hi")
}

send(test)
`, { enableConsole: true, customConsole: false }))