import React from "react";

const Program = (props) => {
  return <div className={`flex gap-8 ${props.className}`}>
    <div className="imgs flex gap-2 flex-1">
        <div className="left-img">
          <img src={props.img1} alt=""/>
        </div>
        <div className="right-col flex flex-col gap-2">
           <img src={props.img2} alt=""/>
           <img src={props.img3} alt=""/>
        </div>
    </div>

    <div className="Content-area flex-1 flex flex-col gap-5">
        <header>
        <h2 className="text-2xl font-bold">{props.header}</h2>
        <h3 className="text-xl">{props.subHeader}</h3>
        </header>
        <p>{props.description}</p>
    </div>
  </div>;
};

export default Program;
