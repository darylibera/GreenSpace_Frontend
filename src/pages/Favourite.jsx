import { Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import { FaArrowLeft, FaHeart } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import PlantCard from "../components/PlantCard";
import { toast } from "react-toastify";
import axios from "axios";

const Favourite = () => {
  const [favPlants, setFavPlants] = useState([]);
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    getFav();
  }, []);
 
  let favSearch= favPlants?.filter((each) =>
                each.plantName
                  .toLocaleLowerCase()
                  .trim()
                  .includes(searchInput.toLowerCase().trim()),
              )

  const getFav = async () => {
    try {
      let apiResponse = await axios.get(
        "https://greenspace-backend-9irj.onrender.com/plants",
      );
      if (apiResponse.status === 200) {
        setFavPlants(
          apiResponse.data.filter((each) => each.favourite === true),
        );
      } else {
        toast.error("Api calling Failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Api calling Failed");
    }
  };
  return (
    <main className="relative z-10 bg-fixed bg-[url('https://static.vecteezy.com/system/resources/previews/059/840/101/non_2x/room-with-a-lush-potted-plant-free-photo.jpeg')] bg-cover bg-no-repeat bg-center">
      <div className="pb-16 pt-28 w-full px-auto px-4 sm:px-6 lg:px-8 bg-linear-to-br from-[#000000bd] to-[#00000060]">
        <div className="flex items-center justify-between mb-8">
          <NavLink
            to="/garden"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-md border border-white/60 text-green-950 font-semibold hover:bg-white/60 transition-all text-sm shadow-sm"
          >
            <FaArrowLeft size={12} /> Back to Garden
          </NavLink>
        </div>

        <div className="flex flex-col md:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-linear-to-b from-[#1df701] to-[#036100] bg-clip-text pb-1 tracking-tight font-['Comic_Relief',serif]">
              My Favourites
            </h1>
            <p className="text-white/80 text-sm sm:text-base font-medium text-shadow-[0_0_10px_black]">
              Your handpicked collection of beloved plants
            </p>
          </div>

          <div className="flex flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-100">
              <input
                type="search"
                name="search"
                id="searchBar"
                placeholder="Search plants..."
                className="w-full ps-4 pe-10 py-3 text-sm bg-white/75 border-2 border-white rounded-xl font-['Comic_Relief',serif] backdrop-blur-sm text-[#002e06] placeholder:text-[#003f08] font-medium shadow-md outline-none focus:bg-white focus:ring-2 focus:ring-[#0a5800] transition-all"
                onChange={(e) =>
                  setSearchInput(e.target.value.toLocaleLowerCase())
                }
                value={searchInput}
              />

              <FiSearch
                size={20}
                className=" absolute top-1/2 -translate-y-1/2 right-0 -translate-x-4 text-[#002e06]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-9 justify-items-center mx-[clamp(0px,3vw,32px)] mt-8">
          {favSearch.length > 0  ? (
            favSearch.map((each) => <PlantCard plantData={each} getData={getFav} />)
          ) : (
            <div className="w-full min-h-[36vh] col-span-1 sm:col-span-2 lg:col-span-3 flex flex-col justify-center items-center gap-3 p-8 text-center rounded-3xl bg-linear-to-br from-[#022c07]/60 via-black/50 to-green-950/60 backdrop-blur-md border border-green-400/35">
              <div className="w-16 h-16 rounded-full bg-red-500/15 border border-red-400/30 flex items-center justify-center text-red-500/70 mb-1">
                <FaHeart size={28} />
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-transparent bg-linear-to-b from-[#4ade80] to-[#16a34a] bg-clip-text font-['Comic_Relief',serif] tracking-tight pb-2">
                {favPlants.length===0 ? `No favourites yet !!` : `Search Not Found !!` }
              </h3>

              <p className="text-white/70 text-sm sm:text-base font-medium max-w-md line-clamp-2 mb-5">
                {favPlants.length===0 ? `Your favourites list is empty. Tap the heart icon on any plant
                in your garden to save it here!` : `No plants matched your search. Try try addin more favourites`}
              </p>

              <NavLink
                to="/garden"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm bg-linear-to-bl from-[#1b8601] to-[#0b3100] font-bold text-white rubberButton shadow-[0_3px_8px_#000] inset-shadow-[0_1px_2px_white]/70"
              >
                Explore My Garden
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Favourite;
