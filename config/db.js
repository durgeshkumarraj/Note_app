const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URL);
  console.log("db connected");
};

module.exports = { connectDB };
