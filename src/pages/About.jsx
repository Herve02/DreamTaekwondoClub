import React from "react";
import PageHeader from "../components/PageHeader";
import TwocolsCard from "../components/TwocolsCard";
import {
  aboutUs,
  values,
  achievements,
  instructorsIntro,
  instructors,
} from "../contents/aboutContent";
import ValuesCard from "../components/ValuesCard";
import Instructor from "../components/Instructor";
import Footer from "../components/Footer";
import AchievementCard from "../components/AchievementCard";

const About = () => {
  return (
    <div>
      <PageHeader pageTitle="About Us" />

      <TwocolsCard
        className="our-story px-[8%] py-13"
        img={aboutUs.image}
        title={aboutUs.title}
        content={aboutUs.content}
        alt="our story"
      />
      <div className="our-values w-full bg-[#3145A6] text-white flex flex-wrap justify-center gap-5 py-5 px-[8%] ">
        {values.map((val, i) => {
          return (
            <ValuesCard
              className={"flex-1 min-w-[280px] max-w-[30%]"}
              key={i}
              icon={val.icon}
              title={val.title}
              detail={val.detail}
            />
          );
        })}
      </div>

      {/* Achievements */}

      <div className="achievements px-[8%] pt-13 grid gap-5">
        <h2 className="text-4xl font-bold text-center">Achievements</h2>
        <div className="cards-wrapper flex justify-center flex-wrap gap-5">
        {achievements.length > 0 &&
          achievements.map((achievement, i) => {
            return (
              <AchievementCard
                image={achievement.image}
                title={achievement.title}
                year={achievement.year}
                details={achievement.details}
                className={"flex-1 min-w-[280px] sm:max-w-[33%] md:max-w-[50%] max-sm:w-full h-[250px] bg-top bg-cover bg-no-repeat flex justify-center items-end p-4 rounded-xl shadow-xl shadow-black/20"}
                style={{
                  backgroundImage: `url(${achievement.image})`,
                }}
              />
            );
          })}
      </div>
      </div>

      {/* Instructors */}
      <div className="px-[8%] pb-13 w-full">
        <div className="join w-full h-auto py-13 px-[8%] text-center flex flex-col gap-8 justify-center ">
          <h1 className="text-3xl font-bold">{instructorsIntro.title}</h1>
          <p className="text-[16px] leading-7">{instructorsIntro.details}</p>
        </div>

        <div className="instructors grid sm:grid-cols-2 md:grid-cols-3 gap-5 w-full">
          {instructors.map((instructor, i) => {
            return (
              <Instructor
                image={instructor.image}
                alt={instructor.alt}
                name={instructor.name}
                belt={instructor.belt}
                bio={instructor.bio}
              />
            );
          })}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
