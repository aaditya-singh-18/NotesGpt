import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="w-screen flex border-transparent font-medium text-lg -mt-2.5 p-5 h-10 bg-[#182848] bg-opacity-50  justify-center gap-49 items-center text-white border shadow-[inset_0_-50px_36px_-28px_rgba(0,0,0,0.35)]">
      <NavLink className="hover:text-[#9B2A64] transition-colors duration-300 p-2 rounded-2xl" to="/">Home</NavLink>
      <NavLink className="hover:text-[#9B2A64] transition-colors duration-300 p-2 rounded-2xl" to="/pastes">Notes</NavLink>
    </div>
  );
};

export default Navbar;
