import SJPP from "./index.js"

console.log(await SJPP.compile(`int64 buben = "abc"\nfunc add(a,b){ int x = a }`))