import React, { useEffect, useState } from "react";
import PlantForm from "../components/PlantForm";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const EditPlant = () => {
  
  return (
    <main  className="bg-[url('https://static.vecteezy.com/system/resources/previews/054/878/430/non_2x/minimalist-bathroom-with-single-plant-and-natural-light-creating-serene-atmosphere-free-photo.jpeg')] bg-cover bg-no-repeat bg-center">
      <div className=" z-10 pt-25  px-4 pb-16  flex justify-center md:flex-row gap-10 bg-linear-to-br from-black to-transparent">
        <PlantForm  />
      </div>
    </main>
  );
};

export default EditPlant;
