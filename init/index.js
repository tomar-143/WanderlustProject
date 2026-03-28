const mongoose= require('mongoose');
const initData= require('./data.js'); // Assuming you have a data.js file in the init folder
const Listing = require('../models/listing'); // Adjust the path as necessary

main().then(() => {
    console.log('Connected to MongoDB');
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/airbnb');
}

async function initializeDB() {
    await Listing.deleteMany({}); // Clear existing listings
    initData.data = initData.data.map((obj) =>({...obj, owner:'68b6002bfc8041a18966d224'}));
    await Listing.insertMany(initData.data);
    console.log('Database initialized with default data');
}

initializeDB();
