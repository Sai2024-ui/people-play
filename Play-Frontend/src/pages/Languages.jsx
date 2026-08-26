import { useEffect, useState } from "react"
import VideoCard from "./VideoCard"

const Languages = () => {

  const [videos, setVideos] = useState([])
  const [apiError, setApiError] = useState(false)

  const BackendURL = import.meta.env.VITE_API_URL || "http://localhost:5000"
  useEffect(() => {


    const fetchVideos = async () => {
     try {
      const res = await fetch(`${BackendURL}/videos/languages`)
      const data = await res.json()
        if (data.error || !data.videos) setApiError(true);
        else setVideos(data.videos);
      } catch (err) {
        console.log(err)
        setApiError(true);
      }
    }

    fetchVideos()

  }, [])

  return (
    <div className="max-w-[2200px] mx-auto pt-6 px-4 md:px-6">
       <div className="flex items-center gap-4 mb-8 border-b border-[#272727] pb-4">
        <div className="w-12 h-12 bg-[#272727] rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95a15.65 15.65 0 00-1.38-3.56A8.03 8.03 0 0118.92 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.987 7.987 0 015.08 16zm2.95-8H5.08a7.987 7.987 0 013.3-3.56A15.65 15.65 0 007.03 8zm3.59 11.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 01-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/></svg>
      </div>
        <h2 className="text-3xl font-bold text-white tracking-tight">Languages</h2>
      </div>

      {apiError && (
        <div className="w-full p-4 mb-6 text-center text-red-400 bg-red-900/20 border border-red-800 rounded-lg">
          ⚠️ YouTube API Quota Exceeded. Could not load trending videos.
        </div>
      )}
     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-10">
        {videos?.map((video, index) => (
          <VideoCard key={video.videoId + index} video={video} />
        ))}
      </div>
    </div>
  )
}

export default Languages