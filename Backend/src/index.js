const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const dotenv = require("dotenv").config();
const authRoutes = require("./routes/auth")
const eventRoutes = require("./routes/events");
const bookingRoutes = require("./routes/booking");
const paymentRoutes = require("./routes/payment");
const adminRoutes = require("./routes/adminRoutes");
const fileUpload = require("express-fileupload");

const app = express();
app.use(cors({
    origin: ["http://localhost:5173", process.env.FRONTEND_URL],
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const PORT = process.env.PORT || 5000;


// Routes 

app.get("/",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Event Booking route is working"
    })
})
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/admin", adminRoutes);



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
