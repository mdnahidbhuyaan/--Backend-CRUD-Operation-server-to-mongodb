const mongoose = require('mongoose');


async function connectDB(){

        await mongoose.connect("mongodb+srv://yt:AKVgSWoG6pcnNOXV@yr-copmlate-project.gpfoqg9.mongodb.net/hally2")
        console.log("Connected to DB ")
 
}

module.exports = connectDB