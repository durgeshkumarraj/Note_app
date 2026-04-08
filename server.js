const express = require("express");
const app = express();
const fs=require("fs")
const cors = require("cors");

require("dotenv").config();
const { connectDB } = require("./config/db");
// const schema = require("./model/noteSchema");
const noteRouter=require("./Routes/noteRouter")

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json())
app.use("/noteapi",noteRouter)

connectDB();

app.get("/", (req, res) => {
   res.send("NOTE APPLICATION");
});

app.listen(process.env.PORT, () => {
  console.log(`server is running on port ${process.env.PORT}`);
});
