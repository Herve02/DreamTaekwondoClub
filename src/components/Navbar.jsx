import React from "react";
import { Link } from "react-router-dom";

const Navbar = (props) => {
  return <nav className={`flex justify-between items-center h-20 px-[8%] w-full border-b border-b-[#FFAAAB] ${props.className}`}>
         <div className="logo h-full"><img src="../src/assets/Images/logo1.png" alt="logo" className="h-full"/></div>
         <ul className="links flex gap-5 text-xl font-medium text-white">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/program">Programs</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contacts</Link></li>
         </ul>
  </nav>;
};

export default Navbar;
