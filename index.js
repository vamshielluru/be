require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
let customerRoutes = require("./routes/customerRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use("/customer",customerRoutes);

app.get("/",(req,res)=>{
    res.send("this is server.js get method");
});

const PORT = process.env.PORT||5000;

app.listen(PORT, "0.0.0.0",() => {
    console.log("Server running on port 5000")
});   