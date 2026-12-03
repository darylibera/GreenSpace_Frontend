import React from 'react'
import { NavLink } from 'react-router-dom'
import { IoLeafSharp } from 'react-icons/io5'
import {  FaYoutube, FaLinkedin, FaInstagram } from 'react-icons/fa'


const Footer = () => {
  return (
    <footer className="bg-[#042b0e] text-white px-6 py-10 md:px-12 md:py-12 w-full mt-auto z-100">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-10">
        
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <IoLeafSharp className="text-4xl text-white" />
            <div className="flex flex-col">
              <span className="font-bold text-2xl leading-none">GreenSpace</span>
              <span className="text-xs text-green-200/80 mt-1">My Garden</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <p className="text-sm text-green-100/90 font-medium">
            Grow Green. Live Better.
          </p>
          <div className="flex items-center gap-4">
            <NavLink  className="w-9 h-9 rounded-full border border-green-600/50 flex items-center justify-center text-green-100 hover:bg-white/10 hover:border-white transition-all relative">
            <div className="absolute z-0 w-full max-w-sm  aspect-square rounded-full overflow-hidden border bg-transparent border-white/50 shadow-2xl flex items-center justify-center p-3 hoverRing opacity-0"></div>
              <FaInstagram size={16} />
            </NavLink>
            <NavLink className="w-9 h-9 rounded-full border border-green-600/50 flex items-center justify-center text-green-100 hover:bg-white/10 hover:border-white transition-all relative">
            <div className="absolute z-0 w-full max-w-sm  aspect-square rounded-full overflow-hidden border bg-transparent border-white/50 shadow-2xl flex items-center justify-center p-3 hoverRing opacity-0"></div>
              <FaYoutube size={16} />
            </NavLink>
            <NavLink  className="w-9 h-9 rounded-full border border-green-600/50 flex items-center justify-center text-green-100 hover:bg-white/10 hover:border-white transition-all relative">
            <div className="absolute z-0 w-full max-w-sm  aspect-square rounded-full overflow-hidden border bg-transparent border-white/50 shadow-2xl flex items-center justify-center p-3 hoverRing opacity-0"></div>
              <FaLinkedin size={16} />
            </NavLink>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer