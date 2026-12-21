import SJPP from "./index.js"

console.log(await SJPP.run(`
#install console as console

int x = 0
switch (x) {
    case 1 {
        console_log("Bublik!")
        break
    }
    case 0 {
        console_log("Nubric!")
        break
    }
    case 2 {
        console_log("Dubric!")
    }
}
`, { enableConsole: true, customConsole: false }))