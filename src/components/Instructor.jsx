import React from "react";

const Instructor = (props) => {
  return (
    <div className="h-[420px] max-h-[420px] w-full rounded-2xl pb-3 bg-[#F9E6E6] shadow-xl shadow-black/20 overflow-hidden ">
      <div className="img h-[300px] overflow-hidden">
        <img src={props.image} alt={props.alt} className="h-full w-full object-cover object-top"/>
      </div>
      <div className="info px-3 py-2">
        <h3>{props.name}</h3>
      <p className="">{props.belt}</p>
      <p className="line-clamp-2">{props.bio}</p>
      </div>
    </div>
  );
};

export default Instructor;
