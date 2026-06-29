const PORT = process.env.PORT || 5050;
const aiRoutes = require("./routes/aiRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const userRoutes = require("./routes/userRoutes");
const express = require("express");
const cors = require("cors");
require("dotenv").config();


const { connectDB } = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/properties", propertyRoutes);
app.use("/users", userRoutes);
app.use("/ai", aiRoutes);



app.get("/", (req, res) => {
  res.send("PROP CRM API is running!");
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});