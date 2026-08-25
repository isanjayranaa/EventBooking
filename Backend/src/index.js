const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const dotenv = require("dotenv").config();
const authRoutes = require("./routes/auth")


const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;


// Routes 

app.use("/api/auth",authRoutes);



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
