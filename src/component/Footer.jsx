import React from "react";
import image from "../assets/image.png";
const Footer = () => {
  return (
    <div className="w-full h-[100px] shadow-lg flex items-center">
      <div className="h-full w-full flex items-center pl-4 gap-5">
        <img src={image} alt="" className="h-[60%]" />
        <div>
          <h1>Hello world</h1>
          <p></p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
