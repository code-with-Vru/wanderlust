const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require('../models/listing.js'); // ✅ correct
const mongo_Url = "mongodb://127.0.0.1:27017/wanderlust";

main().then(()=>{
    console.log("connection successful");
})
.catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect(mongo_Url);
}

const initDB = async ()=>{
    await Listing.deleteMany({});
    await Listing.insertMany(initData.data);
    console.log("data was initialize");
};

initDB();