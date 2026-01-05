import kidsimage1 from "../assets/Images/kidsimg1.png"
import kidsimage2 from "../assets/Images/kidsimg2.png"
import kidsimage3 from "../assets/Images/kidsimg3.png"
import adultimage1 from "../assets/Images/adultimg1.png"
import adultimage2 from "../assets/Images/adultimg2.png"
import adultimage3 from "../assets/Images/adultimg3.png"

import calendar from "../assets/Images/Icons/calendar.svg"
import gift from "../assets/Images/Icons/gift.svg"
import eye from "../assets/Images/Icons/eye.svg"
import uniform from "../assets/Images/Icons/uniform.svg"


export const kidsProgram = {
  header: "Kids Program (Ages 4–14)",
  subHeader: "Build Confidence, Discipline, and Strong Foundations",
  description:
    "Our Kids Program is designed to help children grow both physically and mentally in a fun, structured, and supportive environment. Through Taekwondo, young students develop balance, coordination, discipline, and respect while learning the importance of focus and teamwork. Each class combines basic techniques, exciting drills, and age-appropriate self-defense skills that keep children engaged and motivated. We help kids build confidence, improve listening skills, and develop positive habits that carry over into school and home life. Whether they want to compete or simply become more active, our Kids Program gives every child the opportunity to learn, grow, and shine.",
  images: [kidsimage1, kidsimage2, kidsimage3],
};

export const adultProgram = {
  header: "Adult Program (Ages 15–80)",
  subHeader: "Build Confidence, Discipline, and Strong Foundations",
  description:
    "Our Kids Program is designed to help children grow both physically and mentally in a fun, structured, and supportive environment. Through Taekwondo, young students develop balance, coordination, discipline, and respect while learning the importance of focus and teamwork. Each class combines basic techniques, exciting drills, and age-appropriate self-defense skills that keep children engaged and motivated. We help kids build confidence, improve listening skills, and develop positive habits that carry over into school and home life. Whether they want to compete or simply become more active, our Kids Program gives every child the opportunity to learn, grow, and shine.",
  images: [adultimage1, adultimage2, adultimage3],
};


export const pricingsPackage = {
    monthlyPrice:{
     icon: calendar,
     header: "25,000 RWF per month",
    }, 
    promo:{
     icon: gift,
     header: "First Month FREE for all new students",
    }, 
    hiddenFees:{
     icon: eye,
     header: "No hidden fees",
    }, 
    uniform:{
     icon: uniform,
     header: "uniform purchase",
    }, 

}