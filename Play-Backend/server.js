const express = require("express")
const cors = require("cors")
const path = require("path")
const videoRoutes = require("./routes/videos")

require("dotenv").config({
  path: path.resolve(__dirname, "../.env")
})

const app = express()

app.use(cors())
app.use(express.json())
app.use("/videos", videoRoutes)

app.get("/", (req, res) => {
  res.send("YouTube Clone API running")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})