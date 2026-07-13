//------------------------------imports
const express = require("express");
const app = express();
const dotenv = require("dotenv").config();
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const morgan = require("morgan");

const User = require("models/user");
const User = require("models/listing");
const User = require("models/review");

const dns = require("dns");
const console = require("console");
dns.setServers(["8.8.8.8", "1.1.1.1"]);



//-----------------connect to database
async function conntectToDB(){

    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log(`Connected to ${mongoose.connection.name} Database.`)
    }

    catch(error) {
        console.log("Error Occured", error)
    }
}

conntectToDB();



//--------------------------middleware
app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_change"));
app.use(morgan("dev"));



//---------------------routes // GET /





//----------------listen on port 3000
app.listen(3000,()=>{
    console.log('App is Running')
});