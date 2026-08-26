const axios = require("axios");

const getMusicVideos = async (req, res) => {

  const pageToken = req.query.pageToken || ""

  try {

    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/videos",
      {
        params: {
          part: "snippet,statistics",
          chart: "mostPopular",
          videoCategoryId: "10", // Music category
          regionCode: "IN",
          maxResults: 20,
          pageToken: pageToken,
          key: process.env.API_KEY || process.env.YOUTUBE_API_KEY
        }
      }
    )

    const videos = response.data.items.map((item) => ({
      videoId: item.id,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.medium.url,
      channel: item.snippet.channelTitle
    }))

    res.json({
      videos,
      nextPageToken: response.data.nextPageToken
    })

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch music videos" })
  }

}

const searchVideos = async (req, res) => {

  const query = req.query.q
  const pageToken = req.query.pageToken || ""

  try {

    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/search",
      {
        params: {
          part: "snippet",
          q: query,
          maxResults: 20,
          type: "video",
          pageToken: pageToken,
          key: process.env.API_KEY || process.env.YOUTUBE_API_KEY
        }
      }
    )

    const videos = response.data.items.map((item) => ({
      videoId: item.id.videoId,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.medium.url,
      channel: item.snippet.channelTitle,
      publishedAt: item.snippet.publishedAt
    }))

    res.json({
      videos,
      nextPageToken: response.data.nextPageToken
    })

  } catch (error) {
    console.log(error.message)
    res.status(500).json({video: []})
  }

}
const getVideoDetails = async (req, res) => {

  const videoId = req.params.id

  try {

    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/videos",
      {
        params: {
          part: "snippet,statistics",
          id: videoId,
          key: process.env.API_KEY || process.env.YOUTUBE_API_KEY
        }
      }
    )

    const video = response.data.items[0]

    const videoData = {
      videoId: video.id,
      title: video.snippet.title,
      description: video.snippet.description,
      channel: video.snippet.channelTitle,
      views: video.statistics.viewCount,
      publishedAt: video.snippet.publishedAt
    }

    res.json(videoData)

  } catch (error) {

    console.log(error.message)

    res.status(500).json({
      error: "Failed to fetch video details"
    })

  }

}

const getHomeVideos = async (req, res) => {
  const pageToken = req.query.pageToken || ""
  const lang = req.query.lang || "telugu" 

  try {
    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/search",
      {
        params: {
          part: "snippet",
          q: `${lang} songs OR ${lang} videos`,
          type: "video",
          maxResults: 20,
          pageToken: pageToken,
          key: process.env.API_KEY || process.env.YOUTUBE_API_KEY
        }
      }
    )

    const videos = response.data.items.map((item) => ({
      videoId: item.id.videoId,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.medium.url,
      channel: item.snippet.channelTitle,
      publishedAt: item.snippet.publishedAt
    }))

    res.json({
      videos,
      nextPageToken: response.data.nextPageToken
    })

  } catch (error) {
    console.log(error.message)
    res.json({
      videos: [],
      error: "Failed to fetch home videos"
    })
  }
}

const getTrendingVideos = async(req, res) =>{
  const pageToken = req.query.pageToken || ""

try{
  const response = await axios.get(
    "https://www.googleapis.com/youtube/v3/videos",
    {
      params: {
        part:"snippet,statistics",
        chart: "mostpopular",
        regioncode: "IN",
        maxResults:20,
        pageToken: pageToken,
        key: process.env.API_KEY || process.env.YOUTUBE_API_KEY
      }
    }
  )
  const videos = response.data.items.map((item) => ({
      videoId: item.id,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.medium.url,
      channel: item.snippet.channelTitle,
      views: item.statistics.viewCount
    }))

    res.json({
      videos,
      nextPageToken: response.data.nextPageToken
    })
  }catch(error){
    console.log(error)
    res.status(500).json({error:error.message})
  }
}

const getNewsVideos = async (req, res) => {

  const pageToken = req.query.pageToken || ""

  try {

    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/videos",
      {
        params: {
          part: "snippet,statistics",
          chart: "mostPopular",
          videoCategoryId: "25", // News category
          regionCode: "IN",
          maxResults: 20,
          pageToken: pageToken,
          key: process.env.API_KEY || process.env.YOUTUBE_API_KEY
        }
      }
    )

    const videos = response.data.items.map((item) => ({
      videoId: item.id,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.medium.url,
      channel: item.snippet.channelTitle
    }))

    res.json({
      videos,
      nextPageToken: response.data.nextPageToken
    })

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch news videos" })
  }

}

const getLanguageVideos = async (req, res) => {

  const pageToken = req.query.pageToken || ""

  try {

    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/search",
      {
        params: {
          part: "snippet",
          q: "telugu songs", // you can change language
          type: "video",
          maxResults: 20,
          pageToken: pageToken,
          key: process.env.API_KEY || process.env.YOUTUBE_API_KEY
        }
      }
    )

    const videos = response.data.items.map((item) => ({
      videoId: item.id.videoId,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.medium.url,
      channel: item.snippet.channelTitle
    }))

    res.json({
      videos,
      nextPageToken: response.data.nextPageToken
    })

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch language videos" })
  }

}

const getRelatedVideos = async (req, res) => {
  const videoId = req.params.id

  try {

    const videoResponse = await axios.get(
      "https://www.googleapis.com/youtube/v3/videos",
      {
        params: {
          part: "snippet",
          id: videoId,
          key: process.env.API_KEY || process.env.YOUTUBE_API_KEY
        }
      }
    )

    if (!videoResponse.data.items.length) {
      return res.json({ videos: [] })
    }

    const title = videoResponse.data.items[0].snippet.title

    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/search",
      {
        params: {
          part: "snippet",
          q: title,
          type: "video",
          maxResults: 10,
          key: process.env.API_KEY || process.env.YOUTUBE_API_KEY
        }
      }
    )

    const videos = response.data.items.map(item => ({
      videoId: item.id.videoId,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.medium.url,
      channel: item.snippet.channelTitle
    }))

    res.json({ videos })

  } catch (error) {

    console.log("Related video error:", error.response?.data || error.message)

    res.status(500).json({
      error: "Failed to fetch related videos"
    })

  }
}

module.exports = {searchVideos, getHomeVideos, getVideoDetails, getMusicVideos,getTrendingVideos, getLanguageVideos , getNewsVideos, getRelatedVideos}