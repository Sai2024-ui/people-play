const express = require("express");
const router = express.Router()
const { searchVideos, getHomeVideos, getVideoDetails, getMusicVideos, getTrendingVideos, getLanguageVideos, getNewsVideos, getRelatedVideos} = require("../controllers/videoController")

router.get("/home", getHomeVideos)
router.get("/trending", getTrendingVideos)
router.get("/music", getMusicVideos)
router.get("/news", getNewsVideos)
router.get("/languages", getLanguageVideos)

router.get("/search", searchVideos)
router.get("/related/:id", getRelatedVideos)

router.get("/:id", getVideoDetails)

module.exports = router