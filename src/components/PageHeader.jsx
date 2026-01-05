import React from "react";
import Navbar from "./Navbar";
import headerBg from "../assets/Images/headerBg.jpeg";

const PageHeader = (props) => {
  return (
    <div
      className="bg bg-center bg-cover bg-no-repeat h-[40dvh] flex flex-col"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.5) 60%, rgba(49,69,166,0.4)), url(${headerBg})`,
      }}
    >
      <Navbar className="w-full" />

      
      <div className="flex-1 flex flex-col items-center justify-center">
        <h1 className="text-5xl font-bold text-white">{props.pageTitle}</h1>
      </div>
    </div>
  );
};

export default PageHeader;
