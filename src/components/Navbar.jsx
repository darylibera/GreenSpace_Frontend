import React from "react";
import { IoLeafSharp } from "react-icons/io5";
import { NavLink } from "react-router-dom";
import { GoPlus } from "react-icons/go";
import { GoHomeFill } from "react-icons/go";
import { PiPottedPlantFill } from "react-icons/pi";
import { BsFillInfoCircleFill } from "react-icons/bs";
import { FaHeart } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="fixed top-4 left-4 right-4 z-100 px-0 sm:px-4  bg-white/80 backdrop-blur-sm  rounded-3xl border border-white/90 shadow-[0_0_10px_black] flex justify-between items-center font-bold text-[#003507]">
      <NavLink to={"/"} className="flex gap-1  py-2 sm:py-3 items-center ">
        <IoLeafSharp id="logo" className="text-xl sm:text-3xl   ms-3 sm:ms-6" />
        <span className="font-bold hidden sm:inline text-xl ">GreenSpace</span>
        <span className="font-bold  sm:hidden text-lg ">GS</span>
      </NavLink>

      <nav className=" max-w-6xl mx-auto flex grow items-center justify-evenly md:justify-center md:gap-10 ">
        <NavLink to="/" className="navLink" title="HOME">
          <span className=" text-lg ">
            <GoHomeFill />
          </span>
          <span className=" hidden md:inline text-sm ">Home</span>
        </NavLink>

        <NavLink to="/garden" className="navLink" title="MYGARDEN">
          <span className=" text-lg ">
            <PiPottedPlantFill />
          </span>
          <span className=" hidden md:inline text-sm ">MyGarden</span>
        </NavLink>

        <NavLink to="/about" className="navLink" title="ABOUT">
          <span className="text-lg ">
            <BsFillInfoCircleFill />
          </span>
          <span className=" hidden md:inline text-sm ">About</span>
        </NavLink>
      </nav>
      <div className="flex items-center gap-4 sm:gap-6">
        <NavLink
          title="Favourites"
          to={"/favourite"}
          className="navLinkFav"

        >
          <FaHeart />
        </NavLink>
        <NavLink
          to="/add"
          title="ADD"
          className="buttonClickRubber flex items-center gap-1 p-1 me-1 sm:p-2 md:px-4 rounded-full text-xs sm:text-sm bg-linear-to-b from-black to-green-700 font-bold text-white transition-all"
        >
          <GoPlus className="text-xl" />
          <span className="hidden md:inline text-sm">Add Plant</span>
        </NavLink>
      </div>
    </header>
  );
};

export default Navbar;
