const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const dotenv = require("dotenv").config();
const authRoutes = require("./routes/auth")
const eventRoutes = require("./routes/events");
const bookingRoutes = require("./routes/booking");
const paymentRoutes = require("./routes/payment");


const app = express();
app.use(cors());
app.use(cookieParser());
app.use(express.json());
// //app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 5000;


// Routes 

app.use("/api/auth",authRoutes);
app.use("/api/events",eventRoutes);
app.use("/api/booking",bookingRoutes);
app.use("/api/payment",paymentRoutes);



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
