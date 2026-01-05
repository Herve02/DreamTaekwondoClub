import React from "react";

const ValuesCard = (props) => {
  return (
    <div
      className={`flex flex-col items-center justify-center p-3 text-center gap-3 ${props.className}`}
    >
      <span className="icon text-[#FF0004]">
        <img src={props.icon} alt="" srcset="" />
      </span>
      <h3 className="font-bold">{props.title}</h3>
      <p>{props.detail}</p>
    </div>
  );
};

export default ValuesCard;
