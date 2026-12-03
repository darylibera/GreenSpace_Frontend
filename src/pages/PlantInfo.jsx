import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { IoLeafSharp } from "react-icons/io5";
import { toast } from "react-toastify";
import axios from "axios";
import DeletePlant from "../components/DeletePlant";

const Plantinfo = () => {
  const { id } = useParams();

  const [singlePlant, setSinglePlant] = useState({});

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      let apiResponse = await axios.get(`https://greenspace-backend-9irj.onrender.com/plants/${id}`);
      if (apiResponse.status === 200) {
        setSinglePlant(apiResponse.data);
      } else {
        toast.error("Api calling Failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Api calling Failed");
    }
  };

  return (
    <main className="relative z-10 pt-28 pb-16 px-4 sm:px-8 bg-fixed bg-[url('https://static.vecteezy.com/system/resources/previews/054/451/951/non_2x/a-wooden-table-with-a-green-background-and-plants-in-the-background-free-photo.jpg')] bg-cover bg-no-repeat bg-center min-h-screen flex items-center justify-center">
      <div className="fixed inset-0 bg-linear-to-br from-[#000000c5] to-[#00000065] -z-10" />

      <article className="max-w-5xl w-full bg-linear-to-br from-[#022c07]/75 via-black/65 to-green-950/75 backdrop-blur-xl border border-white/45 rounded-3xl p-4 sm:p-6 md:p-8 shadow-[0_10px_40px_rgba(0,0,0,0.65)] flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/2 relative rounded-2xl overflow-hidden border border-white/25 bg-[radial-gradient(circle_at_center,rgba(121,214,126,0.3),rgba(0,0,0,0.55))] flex items-center justify-center aspect-square group">
          <button
            type="button"
            className="absolute top-4 right-4 p-3 rounded-full bg-white/85 backdrop-blur-md border border-white text-[#206e00] hover:text-rose-600 hover:bg-white hover:scale-105 transition-all shadow-lg z-10 cursor-pointer"
          >
            <FaHeart size={18} />
          </button>

          <img
            src={singlePlant.image}
            alt={singlePlant.plantName}
            className="w-full h-full object-cover object-center drop-shadow-[0_18px_22px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col justify-between py-1">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-green-400/20 text-green-300 text-xs font-extrabold uppercase tracking-widest border border-green-400/40 mb-3">
              {singlePlant.type}
            </span>

            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-transparent bg-linear-to-b from-[#1df701] to-[#15803d] bg-clip-text tracking-tight font-['Comic_Relief',serif] pb-2 break-all">
                {singlePlant.plantName}
              </h1>
              <span className="text-2xl sm:text-3xl font-bold text-white bg-white/10 px-4 py-1 rounded-2xl border border-white/25">
                ${singlePlant.price}
              </span>
            </div>

            <div className="border-t border-white/20 pt-5 mb-8">
              <h2 className="text-sm font-extrabold text-green-300 mb-2.5 flex items-center gap-2 uppercase tracking-wider">
                <IoLeafSharp className="text-green-400 text-base" /> About This
                Plant
              </h2>
              <p className="text-white/85 leading-relaxed font-medium text-sm sm:text-sm break-all">
                {singlePlant.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-white/15">
            <NavLink
              to={`/${singlePlant.id}/edit`}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-white/85 text-[#003006] font-extrabold hover:bg-white active:scale-[0.98] transition-all shadow-md"
            >
              <FiEdit2 size={17} /> Edit
            </NavLink>

            <DeletePlant
              plantData={singlePlant}
              buttonText="Delete"
              styles={{
                 py: 1.7,
                borderRadius: 3,
                bgcolor: "#dc2626",
                color: "white",
                textTransform: "none",
                fontWeight: 700,
                width: "100%",
                display: "flex",
                flex:1,
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            />
          </div>
        </div>
      </article>
    </main>
  );
};

export default Plantinfo;
