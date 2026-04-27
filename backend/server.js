const express = require("express");
const sql = require("mysql2/promise");

//app
const app = express();

//db
const db = sql.createPool({
    host: "sql5.freesqldatabase.com",
    user: "sql5820138",
    password: "y6ly8SwB53",
    database: "sql5820138",
    port: "3306",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

//api
app.get("/projects", async (req, res)=>{
    try{
        const [result] = await db.query("SELECT * FROM projects");
        res.json([result]);
    }
    catch(err){
        console.log(err);
    }
})

//static server for serving frontend pages
app.use(express.static("./pages"));

//connecting to server
app.listen(1000, ()=>{console.log("connected on port 1000");})


