import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Search from "./pages/Search"
import Watch from "./pages/Watch"
import Sidebar from "./components/Sidebar"
import Music from "./pages/Music"
import News from "./pages/News"
import Languages from "./pages/Languages"
import Trending from "./pages/Trending"
import About from "./pages/About"
import './App.css'

function App() {

  return (
    <BrowserRouter>
      {/* Simulating your import './App.css' for the dark theme and scrollbars */}
      <style>{`
        body { background-color: #0f0f0f; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 8px; background: transparent; }
        ::-webkit-scrollbar-thumb { background: #717171; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #a0a0a0; }
      `}</style>

      {/* Styled to be sticky at the top */}
      <Navbar className="sticky top-0 z-50 h-16 w-full bg-[#0f0f0f] border-b border-[#272727]" />
      
      {/* First div: Main layout wrapper. Takes up remaining screen height below navbar */}
      <div className="flex h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#0f0f0f] text-white font-sans"> 
        
        <Sidebar />
        
        {/* Second div: Scrollable content area */}
        <div className="flex-1 overflow-y-auto w-full pb-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/trending" element={<Trending/>} />
            <Route path="/music" element={<Music/>} />
            <Route path="/news" element={<News/>} />
            <Route path="/languages" element={<Languages/>} />
            <Route path="/search" element={<Search />} />
            <Route path="/watch/:id" element={<Watch />} />
            <Route path="/about" element={<About/>} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  )
}

export default App