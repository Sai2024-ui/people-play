const express = require("express")
const cors = require("cors")
const videoRoutes = require("./routes/videos")
require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())
app.use("/videos", videoRoutes)

app.get("/", (req, res) => {
  res.send("YouTube Clone API running")
})

app.listen(5000, () => {
  console.log(`Server running on port http://localhost:5000`)
})