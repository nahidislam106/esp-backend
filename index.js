const express = require("express");
const fetch = require("node-fetch");
const app = express();

const ESP_URL = process.env.ESP_URL || "http://192.168.251.84"; 
// Replace later with ngrok/public IP

app.get("/sensor", async (req, res) => {
  try {
    const response = await fetch(ESP_URL);
    const text = await response.text();
    res.setHeader("Content-Type", "text/html");
    res.send(text);
  } catch (err) {
    console.error("Error fetching ESP:", err);
    res.status(500).send("Error fetching ESP data");
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));
