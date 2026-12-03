import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";
import { IoLeafSharp } from "react-icons/io5";
import { FaLeaf } from "react-icons/fa6";
import { toast } from "react-toastify";
import axios from "axios";

const Home = () => {
  const [count, setCount] = useState({
    plants: 0,
    types: 0,
  });

  useEffect(() => {
    getData();
  }, []);


  const getData = async () => {
    try {
      let apiPlants = await axios.get(
        "https://greenspace-backend-9irj.onrender.com/plants",
      );
      let apiTypes = await axios.get(
        "https://greenspace-backend-9irj.onrender.com/types",
      );
      if (apiPlants.status === 200 && apiTypes.status === 200) {
        setCount({
          plants: Math.floor(apiPlants.data.length/10)*10,
          types: Math.floor(apiTypes.data.length/10)*10,
        });
      } else {
        toast.error("Api Calling Failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Api Calling Failed");
    }
  };

  return (
    <main className="relative flex flex-col w-full  bg-[url('https://static.vecteezy.com/system/resources/previews/054/358/025/non_2x/enchanting-forest-reflection-in-glass-sphere-free-photo.jpg')] bg-cover bg-no-repeat bg-center ">
      <div className=" bg-linear-to-br from-black/80 to-[#00000080] pt-19">
        <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-20 flex flex-col md:flex-row items-center justify-between gap-10 ">
          <div className="flex flex-col items-start w-full md:w-1/2">
            <div
              className=" px-4 py-2 text-sm mb-1 rounded-full  bg-linear-to-r from-[#29f301]/50 to-[#0c3b00]/40 
                           backdrop-blur-sm font-medium  text-white 
                           border-t border-t-white/50 border-b-2 border-b-black/50 
                           shadow-[0_3px_10px_rgba(41,243,1,0.3)] 
                           inset-shadow-[0_1px_1px_rgba(255,255,255,0.4)] 
                           transition-all duration-300 ease-out 
                            hover:-translate-y-0.5 
                            cursor-pointer active:translate-0"
            >
              Grow &bull; Care &bull; Enjoy
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight font-['Comic_Relief',serif]">
              <div className="flex text-shadow-[0_0_20px_black]">
                Welcome
                <span className="relative ms-3 text-white text-shadow-none">
                  t
                  <FaLeaf
                    id="leaf"
                    className="absolute top-0.5 sm:top-1.5 sm:-right-2.5 md:top-2.5 -right-3 md:-right-2.5 text-lg md:text-xl text-[#0ae003]"
                  />
                </span>
                <span>o</span>
              </div>
              <span className="bg-linear-to-b from-[#00ff15] to-[#006600] bg-clip-text text-transparent">
                GreenSpace
              </span>
            </h1>

            <p className="text-white  text-shadow-[0_0_10px_black] text-base sm:text-lg mb-8 max-w-md font-medium font-['Comic_Relief',serif]">
              Your personal garden, made digital.
              <br />
              Discover, manage and grow your plant collection.
            </p>

            <NavLink
              to="/garden"
              className=" relative flex items-center gap-2.5 px-7 py-3.5 rounded-full 
             bg-linear-to-r from-[#29f301]/70 to-[#0c3b00]/85 
             backdrop-blur-md font-semibold tracking-wide text-white 
             border-b-2 border-b-black/50 
             shadow-[0_8px_24px_rgba(41,243,1,0.3)] 
             inset-shadow-[0_1px_1px_rgba(255,255,255,0.4)] 
             transition-all duration-300 ease-out 
             
             active:translate-y-0 active:scale-[0.98]  hoverButton"
            >
              Explore My Garden <FaArrowRight size={14} />
            </NavLink>
          </div>

          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="relative group w-full max-w-sm  aspect-square rounded-full border-[3px] border-none shadow-2xl  bg-white/10 flex items-center justify-center p-3 hover:scale-[1.03] active:scale-[1] cursor-pointer ease-in-out transition-transform duration-300">
              <div
                className="absolute group-hover:border-[gold]/50 z-0 w-full max-w-sm  aspect-square rounded-full overflow-hidden border-[3px] bg-transparent border-white/50 shadow-2xl flex items-center justify-center p-3"
                id="outerRing"
              ></div>
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-white/50 group-hover:border-[gold]/50 bg-white/20  z-2">
                <img
                  src="https://static.vecteezy.com/system/resources/previews/059/628/233/non_2x/lush-green-indoor-plant-in-white-pot-with-vibrant-leaves-for-home-and-office-decor-free-png.png"
                  alt="Plant"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="w-full flex justify-center pb-5 md:pb-10 px-4">
          <div className="flex items-center justify-between w-full max-w-3xl bg-white/78 backdrop-blur-sm border border-white/60 rounded-3xl p-2 md:p-4 shadow-xl text-[#0a3a16]">
            <div className="flex flex-col items-center justify-center w-1/3 border-r border-[#0a3a16]/50">
              <div className="flex items-center gap-2 mb-1">
                <IoLeafSharp className="text-xl text-[#004e0b]" />
                <span className="font-bold text-xl sm:text-2xl">{count.plants}+</span>
              </div>
              <span className="text-xs sm:text-sm font-medium text-[#1a3c22]/80">
                Plants
              </span>
            </div>
            <div className="flex flex-col items-center justify-center w-1/3 border-r border-[#0a3a16]/50">
              <div className="flex items-center gap-2 mb-1">
                <FiHeart className="text-xl text-[#004e0b]" />
                <span className="font-bold text-xl sm:text-2xl">98%</span>
              </div>
              <span className="text-xs sm:text-sm font-medium text-[#1a3c22]/80">
                Healthy
              </span>
            </div>
            <div className="flex flex-col items-center justify-center w-1/3">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-xl  sm:text-2xl">{count.types}+</span>
              </div>
              <span className="text-xs sm:text-sm font-medium text-[#1a3c22]/80">
                Categories
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
