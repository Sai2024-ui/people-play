import { useEffect, useState, useRef } from "react"
import VideoCard from "./VideoCard"


const Home = () => {
  const BackendURL = import.meta.env.VITE_API_URL || "http://localhost:5000"
  const [videos, setVideos] = useState([])
  const [nextPageToken, setNextPageToken] = useState(null)
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true) // 👈 new

  const loaderRef = useRef(null)

  const fetchVideos = async (token = "") => {

    setLoading(true)

    const res = await fetch(
      `${BackendURL}/videos/home?pageToken=${token}`
    )

    const data = await res.json()

    setVideos(prev => [...prev, ...(data.videos || [])])
    setNextPageToken(data.nextPageToken)

    setLoading(false)
  }

  useEffect(() => {
    const fet = async () => {
      await fetchVideos()

      // 👇 force minimum 3 sec loading
      setTimeout(() => {
        setInitialLoading(false)
      }, 3000)
    }
    fet()
  }, [])

  useEffect(() => {

    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && nextPageToken && !loading) {
        fetchVideos(nextPageToken)
      }
    })

    if (loaderRef.current) {
      observer.observe(loaderRef.current)
    }

    return () => observer.disconnect()

  }, [nextPageToken, loading])

  // 🔥 FULL SCREEN LOADER (first time only)
  if (initialLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black">
        <div className="w-12 h-12 border-4 border-gray-700 border-t-white rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white font-sans pb-12">

      <div className="max-w-[2200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-10 p-4 sm:p-6 pt-6">
          {videos.map((video, index) => (
            <VideoCard key={video.videoId + index} video={video} />
          ))}
        </div>

        {/* 🔄 infinite scroll loader */}
        {loading && !initialLoading && (
          <div className="flex justify-center items-center py-6 w-full">
            <div className="w-8 h-8 border-4 border-[#272727] border-t-[#aaaaaa] rounded-full animate-spin"></div>
          </div>
        )}

        <div ref={loaderRef} className="h-5 w-full bg-transparent" />
      </div>

    </div>
  )
}

export default Home