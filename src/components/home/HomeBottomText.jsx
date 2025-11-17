import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-font1 flex items-center justify-center gap-4 p-6">
      <Link
        to="/projects"
        className="text-[3vw] border-2 border-white rounded-full px-[2.5vw] py-[0.8vw] uppercase text-white tracking-widest inline-flex items-center justify-center transition-all duration-300 hover:bg-green-500 hover:border-green-500"
      >
        Project
      </Link>

      <Link
        to="/agence"
        className="text-[3vw] border-2 border-white rounded-full px-[2.5vw] py-[0.8vw] uppercase tracking-widest text-white inline-flex items-center justify-center transition-all duration-300 hover:bg-green-500 hover:border-green-500"
      >
        Agence
      </Link>
    </div>
  );
};

export default HomeBottomText;
