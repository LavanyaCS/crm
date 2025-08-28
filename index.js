const express = require("express");
require("dotenv").config();
const app = express();
const port = process.env.PORT || 8081;
const dbConnection = require("./config/dbConnection");

//middles 
app.use(express.json());
//Routes
const userRoute = require("./route/userRoute");
app.use('/auth/',userRoute);
const customerRoute = require("./route/customerRoute");
app.use(customerRoute);
const caseRoute = require("./route/caseRoute");
app.use(caseRoute);

//Listening
dbConnection();
app.listen(port,()=>{
    console.log(`Server is running on ${port}`);
})
