
import express from "express";
import fetch from "node-fetch";

const router = express.Router();

router.get("/weather", async (req, res) => {
  try {
    const { city, lat, lon, units = "metric" } = req.query;

    // 🚨 If neither city nor coordinates provided
    if (!city && (!lat || !lon)) {
      return res.status(400).json({
        message: "Provide either city OR latitude and longitude",
      });
    }

    const API_KEY = process.env.OPENWEATHER_API_KEY;
    let url;

    if (city) {
      url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${units}&appid=${API_KEY}`;
    } else {
      url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`;
    }

    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== "200") {
      return res.status(400).json({
        message: data.message,
      });
    }

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;