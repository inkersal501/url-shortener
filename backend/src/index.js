const express = require("express");
const connectDB = require("./config/db");
const urlRoutes = require("./routes/url.route");
const compression = require("compression");
const cors = require("cors");
const {PORT} = process.env;

const app = express();
connectDB();
app.use(cors({ origin: "*" }));
app.use(compression());
app.use(express.json());
app.use("/", urlRoutes);

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
