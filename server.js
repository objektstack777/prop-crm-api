const propertyRoutes = require("./routes/propertyRoutes");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB } = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/properties", propertyRoutes);

const PORT = 5050;

app.get("/", (req, res) => {
  res.send("PROP CRM API is running!");
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});