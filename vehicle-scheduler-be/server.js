const express = require("express");
const { getDepots, getVehicles } = require("./services/apiService");
const maximizeImpact = require("./utils/scheduler");
const Log = require("./middleware/logger");
require("dotenv").config();

const app = express();

app.get("/schedule", async (req, res) => {
    try {
        await Log("backend", "info", "route", "Scheduler API called");
        
        const [depots, vehicles] = await Promise.all([getDepots(), getVehicles()]);
        const totalHours = depots.reduce((sum, d) => sum + d.MechanicHours, 0);
        
        const result = maximizeImpact(vehicles, totalHours);
        
        await Log("backend", "info", "service", "Scheduler completed successfully");
        res.status(200).json(result);
    } catch (e) {
        const msg = e.response?.data || e.message;
        await Log("backend", "error", "handler", msg);
        res.status(500).json({ error: msg });
    }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`Server is running and listening on port ${PORT}`);
});