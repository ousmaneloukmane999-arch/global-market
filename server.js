const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/status", (req, res) => {
res.json({
success: true,
name: "GLOBAL MARKET",
slogan: "Mon Marché",
creator: "Ousmane",
idea: "Nafiz",
status: "online"
});
});

app.get("/", (req, res) => {
res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
console.log("GLOBAL MARKET running on port ${PORT}");
});