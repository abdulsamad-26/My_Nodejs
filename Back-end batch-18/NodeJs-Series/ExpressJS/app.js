const express = require("express");
const PORT = 5173;
const app = express();

app.get("/", (req,res) => {
   res.send("<h1 style='height:90vh;display:flex;justify-content:center;align-items:center;color:green;text-align:center;'>Tesla's Roadster Car</h1>");
});


app.get("/about", (req,res) => {
    const name = req.query.name;
    res.send(`<h1 style='height:90vh;display:flex;justify-content:center;align-items:center;color:brown;text-align:center;'>Tesla's Roadster Car Develop By ${name}</h1>`);
 });


app.listen(PORT, () => {
    console.log(`My Server is running on PORT NO: ${PORT}`);
});