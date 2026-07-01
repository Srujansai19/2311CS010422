const axios = require("axios");
require("dotenv").config();

const headers ={ Authorization:`Bearer ${process.env.ACCESS_TOKEN}`};

async function getDepots(){
    const response =await axios.get(process.env.DEPOTS_API, {headers});
    return response.data.depots;
}

async function getVehicles() {
    const response =await axios.get(process.env.VEHICLES_API,{headers});
    return response.data.vehicles;
}

module.exports= {getDepots,getVehicles};