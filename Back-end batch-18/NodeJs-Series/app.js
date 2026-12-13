const http = require('http')
const user = require('./user')
zzssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss
let PORT = 3000
http.createServer((req,res)=>{
    // res.write("Hello whats going on gggggg!")
    res.write(JSON.stringify(user))
    res.writeHead(200, "Content-type")
    res.end()

}).listen(PORT,()=>{
console.log(`my server is running at ${PORT}`);
});