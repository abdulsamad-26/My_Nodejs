const fs = require("fs")
const path = require("path")
const process = require("process")

const folderdirectory = path.join(__dirname, "CRUD")

console.log(folderdirectory);




            // 1: Create Files




// for(let i = 0; i<6; i++){
//     fs.writeFileSync(`${folderdirectory}/Gio${i}`,`This OG file is no: ${i}`)
// };




            // 2: Delete Files




// const delfile = process.argv[2]
// fs.unlinkSync(`${folderdirectory}/${delfile}`)




            // 3: Read Files Name




// const files = fs.readdirSync(folderdirectory);
// files.forEach((file)=>{
//     console.log('The File Name Is :' , file);
// });




            // 4: Read The Content Of Files




// fs.readFile(`${folderdirectory}/Gio1`,"utf-8", (err,fileContent) => {
//     console.log(fileContent);
// })

const file = fs.readFile(`${folderdirectory}/Gio1`)
console.log();
