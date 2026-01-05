import React from "react";

const TwocolsCard = (props) => {
  return (
    <div className={`flex gap-8 max-sm:flex-col ${props.className}`}>
      <div className="image flex-1 rounded-xl overflow-hidden">
        <img
          src={props.img}
          alt={props.alt}
          className="w-full object-cover max-h-[400p"
        />
      </div>

      <div className="flex-1 flex flex-col gap-5">
        <h2 className="text-4xl font-bold">{props.title}</h2>
        <p className="text-[16px]">{props.content}</p>
      </div>
    </div>
  );
};

export default TwocolsCard;
