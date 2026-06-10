const cors = require("cors");
const express = require("express");
const routes = require("./routes");
const authRoutes = require("./authroutes")

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", routes);
app.use("/", authRoutes);

app.get("/test", (req, res) => {
    res.send("This is a test that I can see.");
});

module.exports = app;