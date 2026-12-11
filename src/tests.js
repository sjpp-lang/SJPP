import SJPP from "./index.js"

console.log(await SJPP.compile(`int x = 2 plus 3
int y = x - 1
int z = add(4, 5) + y
`))