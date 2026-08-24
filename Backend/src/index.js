const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const dotenv = require("dotenv").config();


const app = express();
app.use(cors());

const PORT = process.env.PORT || 5000;


connectDB()
    .then(() => {
        console.log("Db connected")
        app.listen(PORT, () => {
            console.log(`Server is running on PORT - ${PORT}`)
        })
    })
    .catch((error) => {
        console.log(`Error while DB connection ${error.message}`)
    })
