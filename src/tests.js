import SJPP from "./index.js"

console.log(await SJPP.compile(`func add(a, b) {
    return a plus b
}
int x = add(4, 5)
`))