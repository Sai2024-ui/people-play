import { Link } from "react-router-dom"

const VideoCard = ({ video }) => {

  return (
    <Link to={`/watch/${video.videoId}`} className="block group cursor-pointer no-underline">
      
      <div className="flex flex-col w-full"><img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full aspect-video object-cover rounded-xl bg-gray-800 group-hover:rounded-none group-hover:scale-[1.015] transition-all duration-300 shadow-md" 
        />
         <h4 className="text-[#f1f1f1] text-base font-semibold line-clamp-2 leading-snug mt-3">
          {video.title}
        </h4>
        <p className="text-[#aaaaaa] text-sm mt-1 hover:text-white transition-colors">
          {video.channel}
        </p>
      </div>
    </Link>
  )
}

export default VideoCard