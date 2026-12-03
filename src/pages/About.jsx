import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaCanadianMapleLeaf,
  FaHeart,
  FaLeaf,
  FaSeedling,
} from "react-icons/fa6";

const About = () => {
  const cardData = [ 
    {
      icon:<FaHeart />,
      title:'Grow Happier',
      para:"Build a beautiful digital garden that inspires you to keep growing."
    },
    {
      icon:<FaSeedling />,
      title:'Collection Care',
      para:"Keep detailed notes on descriptions, search, and images of every plant."
    },
    {
      icon:<FaLeaf />,
      title:'Easy to Use',
      para:"Add, edit, and manage your entire plant collection with a few simple clicks."
    }
  ]
  return (
    <main className=" bg-[rgb(60,80,24)]">
      <div className="w-full pt-18 px-4  flex justify-center items-center">
        <div className="flex items-center justify-center w-full overflow-hidden">
          <div className="relative flex items-center overflow-hidden border-2 border-white/50 rounded-full p-5 my-3">
            <img
              src="https://as1.ftcdn.net/v2/jpg/10/24/14/06/1000_F_1024140604_0pwCfHG3D4k4HK9cTec4Guz6hqO44hEl.jpg"
              alt="about"
              className="absolute inset-0 object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-black/40"></div>
            <FaCanadianMapleLeaf className="absolute text-[clamp(15px,4vw,50px)] text-amber-300 top-3 right-1/2 translate-x-1/2 " />
            <div className="absolute text-center -ms-5 z-20 h-full flex flex-col justify-between items-center">
              <div></div>
              <div>
                <h1 className="text-[clamp(30px,9vw,90px)] font-['Cinzel_Decorative',serif] font-bold text-[#ffd900] text-shadow-[0_0_20px_black]">
                  Green Space
                </h1>
                <p className="text-[#ffd900] text-[clamp(10px,3vw,28px)] leading-0 font-bold text-shadow-[0_0_20px_black]">
                  Manage your plants
                </p>
              </div>
              <p className="text-white font-bold text-[clamp(9px,1.5vw,18px)]  text-shadow-[0_0_20px_black] max-w-[50%]">
                GreenSpace makes plant care simple and enjoyable. Organize your
                collection, keep track of your plants, and give every little
                leaf the care it deserves.
              </p>
            </div>
            <div className=" z-10 w-[clamp(260px,45vw,520px)] aspect-square border border-white/50 rounded-full"></div>
            <div className=" z-10 w-[clamp(260px,45vw,520px)] aspect-square border border-white/50 rounded-full -ml-[clamp(260px,45vw,520px)] animate-separate"></div>
          </div>
        </div>
      </div>

      <div className="w-full p-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 justify-evenly gap-5">
        

{
  cardData?.map((each, index)=>(
    <div key={index} className="aboutCard">
          <div className="cardIcon">
            {each.icon}
          </div>
          <div>
            <h3>{each.title}</h3>
            <div className="aboutLine"></div>
            <p>
              {
                each.para
              }
            </p>
          </div>
        </div>
  ))
}
        


      </div>
    </main>
  );
};

export default About;
