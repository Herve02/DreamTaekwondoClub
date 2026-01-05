import React from "react";

const PricingCards = (props) => {
  return <div className="flex flex-col gap-3 justify-center rounded-xl bg-[#3145A6] text-white w-ft flex-1 px-5 py-3">
    <div className="icon text-center flex justify-center">
        <img src={props.icon} alt="" />
    </div>
    <h2 className="text-xl font-bold text-center">{props.header}</h2>
  </div>;
};

export default PricingCards;
