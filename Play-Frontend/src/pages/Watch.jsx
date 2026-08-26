import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import VideoCard from "./VideoCard"

const Watch = () => {

  const { id } = useParams()
  const [videoRed, setVideoRed] = useState(null)
  const [videos, setVideos] = useState([])
  const BackendURL = import.meta.env.VITE_API_URL || "http://localhost:5000"

  useEffect(() => {

  const fetchVideos = async () => {
    try {
      const res = await fetch(
        `${BackendURL}/videos/related/${id}`
      )
      const data = await res.json()
      setVideos(data?.videos || [])
    } catch (error) {
      console.log("Related videos error:", error)
      setVideos([])
    }
  }
  fetchVideos()
}, [id])

useEffect(()=>{
  const fetchVideoDetails = async() =>{
    const resp = await fetch(`${BackendURL}/videos/${id}`)
    const data = await resp.json()
    setVideoRed(data)
  }
  fetchVideoDetails()
},[id])

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 md:p-6 w-full max-w-[1800px] mx-auto">
      <div className="flex-1 w-full lg:sticky lg:top-6 lg:self-start z-10">
        <iframe
          
          className="w-full aspect-video rounded-xl bg-black shadow-lg"
          src={`https://www.youtube.com/embed/${id}`}
          allowFullScreen
          title="Video Player"
        />
        <h2 className="text-xl font-bold text-[#f1f1f1] mt-4 mb-1">
          {videoRed?.title || "Loading Title..."}
        </h2>
        
        <p className="text-sm font-medium text-[#aaaaaa] mb-4">
          {videoRed?.channel} • {videoRed?.views} views
        </p>
        <div className="bg-[#272727] hover:bg-[#3f3f3f] transition-colors p-4 rounded-xl mt-2 cursor-pointer shadow-sm">
          <p className="text-sm text-[#f1f1f1] whitespace-pre-line leading-relaxed">
            {videoRed?.description || "Loading description..."}
          </p>
        </div>
        
      </div>
      <div className="w-full lg:w-[350px] xl:w-[400px] shrink-0 space-y-4">
        <h3 className="text-lg font-bold text-[#f1f1f1] mb-4">Up Next</h3>
       {videos.length === 0 ? (
          <p className="text-gray-400 text-sm">
            No suggested videos available
          </p>
        ) : (
          videos.map((video, index) => (
            <VideoCard
              key={video.videoId + index}
              video={video}
            />
          ))
        )}
      </div>

    </div>
  )

}

export default Watch