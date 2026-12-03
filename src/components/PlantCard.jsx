import React from "react";
import { Link } from "react-router-dom";
import { FiEdit2 } from "react-icons/fi";
import { Button } from "@mui/material";
import DeletePlant from "./DeletePlant";
import { FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";
import axios from "axios";

const PlantCard = ({ plantData, getData }) => {

  
  const onFavClick = async(id,fav)=>{
    try {
      let apiFav = await axios.patch(`https://greenspace-backend-9irj.onrender.com/plants/${id}`, {favourite:!fav})
      if (apiFav.status===200) {
        if (apiFav.data.favourite) {
          toast.success("Addded to Favourites")
          getData()
        }else{
          toast.success("removed from Favourites")
          getData()
        }
      }else{
        toast.error("Api calling failed")
      }
    } catch (error) {
      console.log(error);
      toast.error("Couldn't add to favourites")
    }
  }


  return (
    <article className="w-full max-w-xs rounded-3xl bg-white/75 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgba(0,0,0,0.35)] overflow-hidden flex flex-col group transition-all duration-300 ease-in-out hover:shadow-[0_12px_35px_rgba(0,0,0,0.6)] hover:bg-white/85 hover:-translate-y-1">
      <div className="h-52 p-1.5">
        <div className="relative w-full h-full bg-linear-to-b from-[#003507]/20 to-[#003507]/40 overflow-hidden rounded-[20px] border border-[#003f00]/30">
          <img
            src={plantData.image}
            alt={plantData.plantName}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />

          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#003507]/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-[#4ade80]/40">
            {plantData.type}
          </span>
          <Button
            variant="outlined"
            sx={{
              position: "absolute",
              top: 12,
              right: 12,
              minWidth: 0,
              p: 1,
              borderRadius: "50%",
              bgcolor: plantData.favourite
                ? "rgba(254, 226, 226, 0.95)"
                : "rgba(255, 255, 255, 0.85)",
              backdropFilter: "blur(8px)",
              border: plantData.favourite
                ? "1px solid rgba(220, 38, 38, 0.4)"
                : "1px solid rgba(0, 53, 7, 0.25)",
              color: plantData.favourite ? "#dc2626" : "#003507",
              transition: "all 0.2s ease",
            }}
            onClick={()=>onFavClick(plantData.id, plantData.favourite)}
          >
            <FaHeart size={20} />
          </Button>
        </div>
      </div>

      <div className="p-5 pt-3 flex flex-col flex-1">
        <div className="flex justify-between items-center gap-2 mb-2">
          <h3
            title={plantData.plantName}
            className="text-xl font-extrabold text-[#003507] truncate capitalize min-w-0 flex-1"
          >
            {plantData.plantName}
          </h3>

          <span className="font-extrabold text-[#003507] bg-[#003507]/10 border border-[#003507]/20 px-2.5 py-0.5 rounded-xl text-base shrink-0">
            ${plantData.price}
          </span>
        </div>

        <p className="text-sm text-[#05290e] line-clamp-2 mb-5 font-semibold break-all">
          {plantData.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2">
          <Button
            component={Link}
            to={`/${plantData.id}/plant`}
            disableElevation
            sx={{
              borderRadius: 3,
              color: "white",
              bgcolor: "#052E16",
              textTransform: "none",
              fontWeight: 700,
            }}
            className="flex-1 py-2 hoverButton"
          >
            View Details
          </Button>

          <Button
            component={Link}
            to={`/${plantData.id}/edit`}
            disableElevation
            sx={{
              bgcolor: "rgba(255, 255, 255, 0.85)",
              minWidth: 0,
              p: 1.3,
              borderRadius: 3,
              border: "1px solid rgba(0, 53, 7, 0.2)",
              color: "#003507",
            }}
            title="edit"
          >
            <FiEdit2 size={16} />
          </Button>

          <DeletePlant
            plantData={plantData}
            getData={getData}
            styles={{
              bgcolor: "rgba(255, 255, 255, 0.85)",
              minWidth: 0,
              p: 1.3,
              borderRadius: 3,
              border: "1px solid rgba(220, 38, 38, 0.25)",
              color: "#dc2626",
            }}
          />
        </div>
      </div>
    </article>
  );
};

export default PlantCard;
