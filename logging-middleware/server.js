const express = require("express");
require("dotenv").config();
const Log = require("./middleware/logger.js");
const app = express();

app.use(express.json());

app.get("/",async(req,res) => {
    await Log(
        "backend",
        "info",
        "route",
        "Home API was called"
    );
    res.send("Logging Middleware Working");
});

app.get("/error",async(req, res) => {
    await Log(
        "backend",
        "error",
        "handler",
        "Sample error generated"
    );
    res.status(500).send("Error Route");
});

app.listen(process.env.PORT,() => {
    console.log(`Server running on port ${process.env.PORT}`);
});