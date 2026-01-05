import Navbar from "../components/Navbar";
// import benefitsOfT from "../assets/Images/img9"
import {
  heroSection,
  benefitsOfTaekwondo,
  cta,
  whyJoinUs,
  programs,
  joinUsCta,
} from "../contents/homeContent";
import heroBg from "../assets/Images/heroBg.png";
import TwocolsCard from "../components/TwocolsCard";
import ProgramsCards from "../components/ProgramsCards";
import Button from "../components/Button";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="w-full h-dvh">
      <header
        className="heroSection w-full h-dvh bg-center bg-cover bg-no-repeat relative flex flex-col items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.5) 60%, rgba(49, 69, 166,0.4)),url(${heroBg})`,
        }}
      >
        <Navbar className="align-top" />

        <div className="intro m-auto text-center w-[70%] flex flex-col justify-center items-center gap-5">
          <h3 className="text-4xl text-[#FF0004] font-semibold">
            {heroSection.welcoming}
          </h3>
          <h1 className="text-6xl  text-[#FF0004] font-bold">
            {heroSection.name}
          </h1>
          <p className="text-xl w-[80%] text-white">{heroSection.intro}</p>
        </div>
      </header>

      {/* benefits of Taekwondo */}
      <div className="benefits w-full">
        <TwocolsCard
          className={" flex gap-8 px-[8%] justify-center py-13"}
          title={benefitsOfTaekwondo.title}
          img={benefitsOfTaekwondo.image}
          alt={"Benefits of Taekwondo"}
          content={benefitsOfTaekwondo.description}
        />
      </div>
      {/* CTA section: Start Today and Change Your Life */}
      <div className="cta w-full">
        <TwocolsCard
          className={
            " flex flex-row-reverse gap-8 px-[8%] justify-center py-13"
          }
          title={cta.title}
          img={cta.image}
          alt={"Benefits of Taekwondo"}
          content={cta.description}
        />
      </div>

      {/* why join Dream taekwondo club */}

      <div className="join w-full h-auto py-13 px-[8%] bg-[#3145A6] text-white text-center flex flex-col gap-8 justify-center ">
        <h1 className="text-4xl">{whyJoinUs.title}</h1>
        <p className="text-[16px] leading-7">{whyJoinUs.content}</p>
      </div>

      {/* programs */}
      <div className="programs px-[8%] pt-13 flex flex-col gap-10">
        <h2 className="text-4xl font-bold text-center">Our Programs</h2>
        <div className="wrapper flex gap-8">
          <ProgramsCards
            className="flex-1 bg-center bg-cover bg-no-repeat"
            title={programs.kids.category}
            age={programs.kids.age}
            style={{
              backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.8) 60%, rgba(49, 69, 166,0.7)),url(${programs.kids.image})`,
            }}
          />

          <ProgramsCards
            className="flex-1 bg-center bg-cover bg-no-repeat"
            title={programs.adults.category}
            age={programs.adults.age}
            style={{
              backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.8) 60%, rgba(49, 69, 166,0.7)),url(${programs.adults.image})`,
            }}
          />
        </div>
      </div>

      {/* gallery highlights */}
      <div className="highlights px-[8%] py-13 flex flex-col gap-5">
        <h2 className="text-4xl text-center font-bold underline">
          Highlights from our gallery
        </h2>
        <div className="images grid grid-cols-3 justify-center items-center gap-5">
          <img
            src={heroBg}
            alt=""
            srcset=""
            className="h-[200px] object-cover"
          />
          <img
            src={heroBg}
            alt=""
            srcset=""
            className="h-[200px] object-cover"
          />
          <img
            src={heroBg}
            alt=""
            srcset=""
            className="h-[200px] object-cover"
          />
          <img
            src={heroBg}
            alt=""
            srcset=""
            className="h-[200px] object-cover"
          />
          <img
            src={heroBg}
            alt=""
            srcset=""
            className="h-[200px] object-cover"
          />
          <img
            src={heroBg}
            alt=""
            srcset=""
            className="h-[200px] object-cover"
          />
        </div>
      </div>

      {/* .join cta  */}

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
        <div className="btn">
          <Button
            className={
              "bg-red-600 px-4 py-2 rounded-xl text-white font-semibold"
            }
            btnText={joinUsCta.btnText}
          />
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Home;
