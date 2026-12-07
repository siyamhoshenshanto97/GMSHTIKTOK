const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "GMSHTIKTOK Backend API",
    message: "Backend server is running."
  });
});

app.post("/api/info", (req, res) => {
  const { url } = req.body || {};

  if (!url || typeof url !== "string") {
    return res.status(400).json({
      error: "Please provide a valid video URL."
    });
  }

  return res.json({
    receivedUrl: url,
    message: "URL received by backend. Configure authorized media handling here."
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
