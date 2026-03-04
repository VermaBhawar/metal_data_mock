const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());

// load JSON data
const dataPath = path.join(__dirname, "mockData.json");
const mockData = JSON.parse(fs.readFileSync(dataPath, "utf8"));

app.get("/:metal/INR", (req, res) => {

  const metal = req.params.metal;

  const records = mockData[metal];

  if (!records) {
    return res.status(404).json({
      error: "Metal not found"
    });
  }

  // pick random record
  const randomIndex = Math.floor(Math.random() * records.length);

  const record = records[randomIndex];

  res.json(record);

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Mock Metals API running on port ${PORT}`);
});