import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {Play} from "lucide-react"

const Navbar = () => {

  const [query, setQuery] = useState("")
  const navigate = useNavigate()
  const handleSearch = (e) =>{
    if(e.key == "Enter") {
      navigate(`/search?q=${query}`)
    }
  }
  const handleHome = () =>{
    navigate("/")
  }
  const handleNav = () =>{
    navigate("/about")
  }
  return (
    <div className="flex items-center justify-between px-4 md:px-6 py-2 bg-[#0f0f0f] h-16 sticky top-0 z-50 w-full">
      <h2 
        onClick={handleHome} 
        className="text-xl font-bold text-white tracking-tighter cursor-pointer flex items-center hover:opacity-80 transition-opacity"
      >
        <Play size={32} className="mr-2 bg-red"/> 
         People Play
      </h2>

      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleSearch}
        className="w-[45%] md:w-[50%] max-w-[600px] bg-[#121212] border border-[#303030] text-[#f1f1f1] rounded-full px-6 py-2.5 outline-none focus:border-blue-500 focus:bg-[#0f0f0f] placeholder-[#aaaaaa] transition-colors shadow-inner"
      />
      
      <img
        src="https://ui-avatars.com/api/?name=Devarla+Venkata&background=3ea6ff&color=fff&size=256" 
        width="40"
        alt="User"
        className="w-9 h-9 rounded-full object-cover cursor-pointer hover:ring-2 hover:ring-[#303030] transition-all"
        onClick={handleNav}
      />

    </div>
  )
}

export default Navbar