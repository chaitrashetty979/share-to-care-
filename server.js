const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors());

// ✅ Serve static files (CSS, JS, images) from same folder
app.use(express.static(__dirname));

const DATA_FILE = "donations.json";

// Create database file if not present
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

// ✅ Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ✅ Donation API
app.post("/donate", (req, res) => {
  const { name, item, quantity, location } = req.body;

  if (!name || !item || !quantity || !location) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const donations = JSON.parse(fs.readFileSync(DATA_FILE));

  donations.push({
    id: Date.now(),
    name,
    item,
    quantity,
    location
  });

  fs.writeFileSync(DATA_FILE, JSON.stringify(donations, null, 2));

  res.json({ message: "Donation added successfully 💚" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});