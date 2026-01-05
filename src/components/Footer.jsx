import React from "react";
import { FaFacebook, FaInstagram, FaMap, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FaMapLocationDot } from "react-icons/fa6";
import { FiMail, FiVoicemail } from "react-icons/fi";

const Footer = () => {
  return <footer className="bg-linear-to-r from-[#000000] to-[#3145A6] py-5">
   <div className="wrapper px-[8%] sm:flex sm:gap-5 justify-between text-white py-4">
    <div className="logo max-h-[150px]">
        <img src="../src/assets/Images/logo1.png" alt="logo" className="h-full"/>
    </div>
    <div className="important-links flex flex-col gap-4">
            <h2 className="text-xl font-bold">Important Links</h2>
        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Programs</a></li>
            <li><a href="#">Gallery</a></li>
            <li><a href="#">Contacts</a></li>          
        </ul>
    </div>
    <div className="contacts flex flex-col gap-4">
        <div className="contacts flex flex-col gap-4">
            <h2 className="text-xl font-bold">Reachout to us</h2>
            <ul>
                <li><a href="mailto:someone@example.com" className="flex items-center gap-2"> <FiMail/> someone@gmail.com</a></li>
                <li><a href=" https://wa.me/0785234933" className="flex items-center gap-2"> <FaWhatsapp/>0785234933</a></li>
                <li><a href="https://maps.app.goo.gl/M7vnECRsq3wWLJ6P8" className="flex items-center gap-2"><FaMapLocationDot/> location:
                Lifestyle GYM Africa LTD <br/>KK 15 RD, Kigali, Rwanda </a></li>
            </ul>
        </div>
        <div className="social-medias flex flex-col gap-4">
            <h2 className="text-xl font-bold">Follow us on our Socials</h2>
            <ul>
                <li><a href="" className="flex items-center gap-2"><FaInstagram/>Dream Taekwondo</a></li>
                <li><a href="" className="flex items-center gap-2"><FaFacebook/>Facebook</a></li>
                <li><a href="" className="flex items-center gap-2"><FaYoutube/>Dream Taekwondo</a></li>
            </ul>
        </div>
    </div>
   </div>
   <div className="copy w-full border-t-2 border-red-50 text-center text-white pt-3">
    <p>&copy; Alright reserved!! Developed by <a href="http://" className="underline text-red-300">Incisor Digital</a></p>
   </div>
  </footer>;
};

export default Footer;
