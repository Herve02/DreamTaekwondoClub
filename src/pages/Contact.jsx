import React from "react";
import PageHeader from "../components/PageHeader";
import Input from "../components/Input";
import Footer from "../components/Footer";
import Button from "../components/Button";
import { FaPhone, FaWhatsapp } from "react-icons/fa";
import { joinUsCta } from "../contents/homeContent";

const Contact = () => {
  return (
    <div>
      <PageHeader 
      pageTitle = "Our Contacts"
      />

      <div className="cta flex flex-col justify-center items-center px-[8%] py-13 gap-5 text-center">
        <h2 className="font-semibold text-4xl">{joinUsCta.cta}</h2>
        <p className="dets text-xl  font-semibold">
          {joinUsCta.detail.split(" ").map((word, i) =>
            word === "Monthly" ? (
              <>
                <br />
                {word}
              </>
            ) : (
              `${word} `
            )
          )}
        </p>
      </div>
      <div className="contacts-wrapper flex gap-8 px-[8%] py-13">
        <div className="flex-1">
          <h3>Connect with us on:</h3>
          <ul>
            <li>
              <a href="" className="flex items-center gap-2">
                <FaWhatsapp /> +25078888888
              </a>
            </li>
            <li>
              <a href="" className="flex items-center gap-2">
                <FaPhone /> +2507888888
              </a>
            </li>
          </ul>

          <h3>or send us form</h3>
          <form action="" className="w-full grid gap-3">
            <div className="group">
              <label htmlFor="Names">Names</label>
              <Input type={"text"} />
            </div>
            <div className="group">
              <label htmlFor="Names">Email</label>
              <Input type={"text"} />
            </div>
            <div className="group">
              <label htmlFor="Tel">Tel</label>
              <Input type={"text"} />
            </div>
            <div className="group">
              <label htmlFor="Program">Program</label>
              <Input type={"text"} />
            </div>
            <div className="group">
              <label htmlFor="Message">Message</label>
              <Input type={"text"} />
            </div>
            <Button
              btnText="Send"
              className="bg-blue-600 outline-none rounded text-white font-semibold py-2 text-[18px]"
            />
          </form>
        </div>
        <div className="map flex-1 border-2 border-blue-600 overflow-hidden rounded-xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3987.447813002536!2d30.1043124!3d-1.9751643!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca7d550cfb133%3A0x88ebf7bd430f750e!2sLIFESTYLE%20GYM%20AFRICA%20LTD!5e0!3m2!1sen!2srw!4v1762427050598!5m2!1sen!2srw"
            width="100%"
            height="100%"
       
            loading="lazy"
          ></iframe>
        </div>
        
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
