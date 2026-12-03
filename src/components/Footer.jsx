import React from 'react'
import { NavLink } from 'react-router-dom'
import { IoLeafSharp } from 'react-icons/io5'
import {  FaYoutube, FaLinkedin, FaInstagram } from 'react-icons/fa'


const Footer = () => {
  return (
    <footer className="bg-[#042b0e] text-white px-6 py-10 md:px-12 md:py-12 w-full mt-auto z-100">
      <div className=' mb-5'>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-10">
        
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-2 text-center sm:text-start">
            <NavLink to="/" className="flex items-center justify-center sm:justify-start gap-3">
              <IoLeafSharp className="text-4xl text-[#00e913]" />
              <div className="flex flex-col">
                <p className="font-bold text-2xl leading-none font-['Comic_Relief',serif]">
                  GreenSpace
                </p>
                <p className="text-xs text-green-200/80 mt-1">My Garden</p>
              </div>
            </NavLink>
            <p className="text-xs sm:text-sm text-green-100/70 max-w-xs mt-1">
              Your personal digital garden to organize, nurture, and grow your plant collection.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <p className="text-sm text-green-100/90 font-medium">
            Grow Green. Live Better.
          </p>
          <div className="flex items-center justify-center gap-4">
            <a href='https://www.instagram.com/dary_libera?jplx=aXg1cW43c3NjNW94' target='_blank' className="w-9 h-9 rounded-full border border-green-600/50 flex items-center justify-center text-green-100 hover:bg-white/10 hover:border-white transition-all relative">
            <div className="absolute z-0 w-full max-w-sm  aspect-square rounded-full overflow-hidden border bg-transparent border-white/50 shadow-2xl flex items-center justify-center p-3 hoverRing opacity-0"></div>
              <FaInstagram size={16} />
            </a>
            <a href='#' className="w-9 h-9 rounded-full border border-green-600/50 flex items-center justify-center text-green-100 hover:bg-white/10 hover:border-white transition-all relative">
            <div className="absolute z-0 w-full max-w-sm  aspect-square rounded-full overflow-hidden border bg-transparent border-white/50 shadow-2xl flex items-center justify-center p-3 hoverRing opacity-0"></div>
              <FaYoutube size={16} />
            </a>
            <a href='https://www.linkedin.com/in/darylibera/' target='_blank'  className="w-9 h-9 rounded-full border border-green-600/50 flex items-center justify-center text-green-100 hover:bg-white/10 hover:border-white transition-all relative">
            <div className="absolute z-0 w-full max-w-sm  aspect-square rounded-full overflow-hidden border bg-transparent border-white/50 shadow-2xl flex items-center justify-center p-3 hoverRing opacity-0"></div>
              <FaLinkedin size={16} />
            </a>
          </div>
        </div>
      </div>
      </div>
      
      <div className="border-t border-green-500/20 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-green-200/70">
          <p>
            &copy; {new Date().getFullYear()} GreenSpace. All rights reserved.
          </p>

          <div className="flex items-center gap-5 font-medium">
            <NavLink to="/" className="hover:text-[#4ade80] transition-colors">
              Home
            </NavLink>
            <NavLink to="/garden" className="hover:text-[#4ade80] transition-colors">
              My Garden
            </NavLink>
            <NavLink to="/add" className="hover:text-[#4ade80] transition-colors">
              Add Plant
            </NavLink>
          </div>

          <p>
            Designed &amp; Built by 
            <span className="text-[#4ade80] ms-1 font-semibold">Dary</span>
          </p>
        </div>
    </footer>
  )
}

export default Footer