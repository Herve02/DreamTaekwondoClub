import React from "react";

const ProgramsCards = (props) => {
  return <div className={`${props.className} h-[300px] rounded-xl flex flex-col items-center justify-center gap-5`} style={props.style}>
        <h2 className="text-6xl text-[#FF0004] font-bold tracking-wider">{props.title}</h2>
        <p className="text-4xl text-white">{props.age}</p>
  </div>;
};

export default ProgramsCards;
