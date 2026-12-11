import SJPP from "./index.js"

console.log(await SJPP.compile(`int64 buben = "abc"\nfunc add(a,b){ int x = a }\nadd(4,5)\nint y = add(4,5)`))