const express = require("express");
const Url = require("../models/url.model");
const redis = require("../config/redis");
const { encode } = require("../utils/base62");
const {APP_URL} = process.env;
const router = express.Router();

/**
 * Shorten URL
 */
router.post("/shorten", async (req, res) => {
  try {
    const { longUrl } = req.body;

    if (!longUrl) {
      return res.status(400).json({ message: "Long URL required" });
    }

    // Check if long URL already exists
    const existingUrl = await Url.findOne({ longUrl });

    if (existingUrl) {
      return res.json({
        shortUrl: `${APP_URL}/${existingUrl.shortCode}`,
        fromCache: true
      });
    }

    // Generate unique short code
    const uniqueId = Date.now() + Math.floor(Math.random() * 1000);
    const shortCode = encode(uniqueId);

    const newUrl = await Url.create({
      shortCode,
      longUrl
    });

    // Cache it
    await redis.set(shortCode, longUrl, "EX", 21600); // 6 hours

     
    res.json({
      shortUrl: `${APP_URL}/${newUrl.shortCode}`,
      fromCache: false
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});
/**
 * Redirect
 */
router.get("/:shortCode", async (req, res) => {
  const { shortCode } = req.params;

  // Cache
  const cachedUrl = await redis.get(shortCode);
  if (cachedUrl) {
    return res.redirect(cachedUrl);
  }

  // DB
  const url = await Url.findOne({ shortCode });
  if (!url) {
    return res.status(404).send("URL not found");
  }

  url.clickCount++;
  await url.save();

  await redis.set(shortCode, url.longUrl, "EX", 21600);

  res.redirect(url.longUrl);
});

module.exports = router;
