const axios = require("axios");
require("dotenv").config();

async function Log(stack, level, packageName, message) {
    try {
        const response = await axios.post(
            process.env.LOG_API,
            {
                stack:stack,
                level:level,
                package:packageName,
                message:message
            },
            {
                headers: {
                    Authorization:`Bearer ${process.env.ACCESS_TOKEN}`,
                    "Content-Type":"application/json"
                }
            }
        );
        console.log("Log sent successfully");
        return response.data;
    }
    catch(error){
        console.log("Unable to send log");
        console.log(error.response?.data || error.message);
    }
}
module.exports = Log;