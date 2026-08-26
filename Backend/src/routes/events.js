const express = require("express");
const {authMiddleware} = require("../middleware/auth.middleware");

const eventRouter = express.Router();


eventRouter.get("/",authMiddleware,(req,res)=>{
    res.json({
        message:"hi"
    })
})

module.exports = eventRouter;