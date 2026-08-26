import { useEffect, useState } from "react"
import VideoCard from "./VideoCard"

const Trending = () => {
  const [videos, setVideos] = useState([]);
  const [apiError, setApiError] = useState(false);
  const BackendURL = import.meta.env.VITE_API_URL || "http://localhost:5000"

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await fetch(`${BackendURL}/videos/trending`);
        const data = await res.json();
        // Protection against API Quota limit errors
        if (data.error || !data.videos) setApiError(true);
        else setVideos(data.videos);
      } catch (err) {
        console.log(err)
        setApiError(true);
      }
    };
    fetchVideos();
  }, []);

  return (
    <div className="max-w-[2200px] mx-auto pt-6 px-4 md:px-6">
      
      {/* Added a nice header for the Trending page */}
      <div className="flex items-center gap-4 mb-8 border-b border-[#272727] pb-4">
        <div className="w-12 h-12 bg-[#272727] rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg>
        </div>
        <h2 className="text-3xl font-bold text-white tracking-tight">Trending</h2>
      </div>

      {apiError && (
        <div className="w-full p-4 mb-6 text-center text-red-400 bg-red-900/20 border border-red-800 rounded-lg">
          ⚠️ YouTube API Quota Exceeded. Could not load trending videos.
        </div>
      )}

      {/* Replaced "video-grid" with the responsive Tailwind grid classes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-10">
        {videos?.map((video, index) => (
          <VideoCard key={video.videoId + index} video={video} />
        ))}
      </div>
    </div>
  );
};

export default Trending