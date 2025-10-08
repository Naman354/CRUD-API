const express = require("express");
const app = express();

require("dotenv").config();

const PORT = process.env.PORT || 5500;

app.use(express.json());

const routes = require("./routes/productRoutes");
app.use("/api", routes);


const db = require("./config/db");

db();

app.listen(PORT , ()=> {
    console.log("The server is started");
});

app.get('/' , (req, res)=> {

    res.send(
        "<h1> This is the default route</h1>"
    );

})
