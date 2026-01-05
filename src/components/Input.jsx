import React from "react";

const Input = (props) => {
  return <div>
    <input type={props.type} className={`w-full px-3 py-1 outline-none text-gray-900 text-[16px] border-2 border-[#7888D4] rounded-md`} />
  </div>;
};

export default Input;
