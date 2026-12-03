import React from "react";
import { Link } from "react-router-dom";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { Button } from "@mui/material";
import DeletePlant from "./DeletePlant";

const PlantCard = ({ plantData, getData }) => {
  return (
    <article className="w-full max-w-xs rounded-3xl bg-white/75 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgba(0,0,0,0.35)] overflow-hidden flex flex-col group transition-all duration-300 ease-in-out hover:shadow-[0_12px_35px_rgba(0,0,0,0.6)] hover:bg-white/85 hover:-translate-y-1">
      <div className="h-52 p-1.5">
        <div className="relative w-full h-full bg-linear-to-b from-[#003507]/20 to-[#003507]/40 overflow-hidden rounded-[20px] border border-white/60">
          <img
            src={plantData.image}
            alt={plantData.plantName}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />

          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#003507]/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-[#4ade80]/40">
            {plantData.type}
          </span>

          <button
            type="button"
            aria-label="Favorite plant"
            className="absolute top-3 right-3 p-2 rounded-full bg-white/85 backdrop-blur-md border border-white text-[#003507] hover:text-rose-600 hover:bg-white hover:scale-105 transition-all shadow-sm cursor-pointer"
          >
            <FaHeart size={15} />
          </button>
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
