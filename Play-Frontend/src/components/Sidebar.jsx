import { Link } from "react-router-dom"

const Sidebar = () => {

  return (
    <div className="hidden lg:flex flex-col w-[220px] shrink-0 bg-[#0f0f0f] px-3 py-3 overflow-y-auto hover:overflow-y-scroll border-r border-[#272727]">
    <Link to="/" className="flex items-center px-3 py-2.5 rounded-lg hover:bg-[#272727] text-[#f1f1f1] text-sm font-medium mb-1 transition-colors">
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mr-4"><path d="M12 3l9 7v11h-6v-7h-6v7H3V10l9-7z"/></svg>
      Home
    </Link>
    <Link to="/trending" className="flex items-center px-3 py-2.5 rounded-lg hover:bg-[#272727] text-[#f1f1f1] text-sm font-medium mb-1 transition-colors">
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mr-4"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg>
      Trending
    </Link>
    <Link to="/music" className="flex items-center px-3 py-2.5 rounded-lg hover:bg-[#272727] text-[#f1f1f1] text-sm font-medium mb-1 transition-colors">
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mr-4"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
      Music
    </Link>
    <Link to="/news" className="flex items-center px-3 py-2.5 rounded-lg hover:bg-[#272727] text-[#f1f1f1] text-sm font-medium mb-1 transition-colors">
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mr-4"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
      News
    </Link>
    <Link to="/languages" className="flex items-center px-3 py-2.5 rounded-lg hover:bg-[#272727] text-[#f1f1f1] text-sm font-medium mb-1 transition-colors">
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mr-4"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95a15.65 15.65 0 00-1.38-3.56A8.03 8.03 0 0118.92 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.987 7.987 0 015.08 16zm2.95-8H5.08a7.987 7.987 0 013.3-3.56A15.65 15.65 0 007.03 8zm3.59 11.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 01-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/></svg>
      Languages
    </Link>
    <Link to="/about" className="flex items-center px-3 py-2.5 rounded-lg hover:bg-[#272727] text-[#f1f1f1] text-sm font-medium mb-1 transition-colors">
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mr-4"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
      About
    </Link>
  </div>
  )

}

export default Sidebar