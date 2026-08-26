import { useEffect, useState, useRef } from "react"
import { useLocation } from "react-router-dom"
import VideoCard from "./VideoCard"

const Search = () => {

  const [videos, setVideos] = useState([])
  const [nextPageToken, setPageToken] = useState(null)
  const [loading , setLoading] = useState(false)

  const loaderRef = useRef(null)
  const location = useLocation()
  const query = new URLSearchParams(location.search).get("q")

  // useEffect(() => {
  const BackendURL = import.meta.env.VITE_API_URL || "http://localhost:5000"

    const fetchVideos = async (token = "") => {
      setLoading(true)
      const res = await fetch(
        `${BackendURL}/videos/search?q=${query}&pageToken=${token}`
      )
      const data = await res.json()
      setVideos(prev => [...prev, ...(data.videos || [])])
      setPageToken(data.nextPageToken)

      setLoading(false)
    }

    useEffect(() => {
      const fet = async() =>{
        setVideos([])
        await fetchVideos();
      }
      fet();
    }, [query])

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


  return (
    <div className="flex flex-col gap-6 max-w-[800px] mx-auto py-8 px-4 w-full">
      
      {/* Optional: A subtle header to show what you searched for */}
      <h3 className="text-xl font-semibold text-white mb-2 border-b border-[#303030] pb-4">
        Search results for: <span className="font-normal text-[#aaaaaa]">{query}</span>
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.length > 0 ? (
          videos.map((video, index) => (
          <VideoCard key={video.videoId + index} video={video} />
        ))
        ) : (
        <div ref={loaderRef} className="h-10"></div>
        )}
      </div>

    </div>
  )
}

export default Search