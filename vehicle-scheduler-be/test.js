const { getDepots, getVehicles } = require("./services/apiService");

async function testAPIs() {
    try {
        console.log("--- Fetching Depots ---");
        const depots = await getDepots();
        console.log(JSON.stringify({ depots }, null, 2));

        console.log("\n--- Fetching Vehicles ---");
        const vehicles = await getVehicles();
        console.log(JSON.stringify({ vehicles }, null, 2));
    } catch (error) {
        console.error("Error fetching data:", error.response?.data || error.message);
    }
}

testAPIs();