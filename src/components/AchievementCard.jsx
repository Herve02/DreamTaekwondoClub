import React from "react";
const AchievementCard = (props) => {
  return <div className={props.className} style={props.style}>
    <div className="description w-full bg-[#3145A6]/90 p-2 rounded-md text-white shadow-md shadow-black/50">
        <h2 className="font-semibold">{props.title}</h2>
        <span className="text-gray-200 text-sm">{props.year}</span>
        <p className="text-gray-200 text-sm">{props.details}</p>
    </div>
  </div>;
};

export default AchievementCard;
