import URL from "../models/urlshortner.js";
import redisClient from "../config/redis.js";
import { nanoid } from "nanoid";
import ValidUrl from 'valid-url'


function generateCode() {
  return nanoid(10);
}

export const createShortCode=async(req,res) => {
  try {
    const { originalUrl } = req.body;
    if (!ValidUrl.isUri(originalUrl)) {
      return res.status(400).json("url is not a valid url");
    }

    //check for the existing url
    const url = await URL.findOne({ originalUrl });
    if (url) {
      return res.status(200).json(`http://localhost:3000/url/redirect/${url.shortCode}`);
    }

    //create a shortcode
    const shortCode = generateCode();
    await URL.create({
      originalUrl,
      shortCode:shortCode,
    })

    //cache the data before sending response expires after 1hr
    await redisClient.setEx(shortCode,process.env.CACHE_KEY, originalUrl);

    res.status(201).json({
      shortUrl:`http://localhost:3000/url/redirect${shortCode}`
    })

  }
  catch (err) {
    res.status(500).json({
      success: false,
      message: "internal server error",
      error:err.message,
    })
  }
}


export const redirect = async (req, res) => {
  try {
    const { shortcode } = req.params;
    //check for the data in the cache;
    const cache = await redisClient.get(shortcode);
    if (cache) { //cache HIT
      return res.redirect(cache.originalUrl);
    }
    
    //CACHE MISS
    const url = await URL.findOne({ shortCode: shortcode });
    if (!url) {
      return res.status(404).json("INVALID CODE");
    }

    url.clicks++;
    await url.save();

    //write Data in the cache before sending to user
    await redisClient.setEx(shortcode, url.originalUrl);

    res.redirect(url.originalUrl);
  }
  catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error:err.message
    })
  }
}

export const urlAnalytics = async (req, res) => {
  try {
    const { shortcode } = req.params;
    const url = await URL.findOne({ shortCode:shortcode });

    if (!url) {
      return res.status(404).json("NOT FOUND");
    }

    return res.status(200).json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      clicks: url.clicks,
      createdAt:url.createdAt
    })
  }
  catch (err) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
      error:err.message,
   }) 
  }
}