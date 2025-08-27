const data=require("fs")
data.writeFileSync("hello.txt","Hello Node.js")
data.appendFileSync("hello.txt","Practice makes perfect")
const readData=data.readFileSync("hello.txt","utf-8")
console.log(readData)
 