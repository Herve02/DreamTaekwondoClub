import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import PricingCards from "../components/PricingCards";
import Program from "../components/Program";
import kyorugi from "../assets/Images/Kyorugi.png";
import {
  adultProgram,
  kidsProgram,
  pricingsPackage,
} from "../contents/Programs";
import Button from "../components/Button";

const Programs = () => {
  return (
    <div>
      <PageHeader pageTitle="Our Programs" />
      <div className="wrapper grid gap-13 my-13 w-full px-[8%]">
        <div className="heading flex flex-col justify-center text-center">
          <h2 className="text-4xl font-bold text-[#3D3838]">
            We Train You Like a worrior
          </h2>
          <p>Train with us and achieve mastery of mind, body, and spirit.</p>
        </div>
        {/* Programs section */}
        <div className="flex flex-col gap-8 w-full">
          <Program
            header={kidsProgram.header}
            subHeader={kidsProgram.subHeader}
            description={kidsProgram.description}
            img1={kidsProgram.images[0]}
            img2={kidsProgram.images[1]}
            img3={kidsProgram.images[2]}
            className={""}
          />
          <Program
            header={adultProgram.header}
            subHeader={adultProgram.subHeader}
            description={adultProgram.description}
            img1={adultProgram.images[0]}
            img2={adultProgram.images[1]}
            img3={adultProgram.images[2]}
            className={""}
          />
        </div>
        <div className="pricings flex flex-col items-center ">
          <h2 className="text-4xl font-bold text-[#3D3838]">Pricings</h2>
          <p className="text-xl py-4">Affordable, Flexible Memberships</p>
          <div className="flex gap-5 justify-center mt-5">
            <PricingCards
              icon={pricingsPackage.monthlyPrice.icon}
              header={pricingsPackage.monthlyPrice.header}
            />
            <PricingCards
              icon={pricingsPackage.promo.icon}
              header={pricingsPackage.promo.header}
            />
            <PricingCards
              icon={pricingsPackage.hiddenFees.icon}
              header={pricingsPackage.hiddenFees.header}
            />
            <PricingCards
              icon={pricingsPackage.uniform.icon}
              header={pricingsPackage.uniform.header}
            />
          </div>
        </div>
        {/* schedule section */}
        <div className="schedule flex flex-col gap-3">
          <h2 className="text-center text-4xl font-bold text-[#3D3838]">Our schedule</h2>
          <div className="Schedule flex gap-5 items-center">
            <div className="contentSide flex-2 flex flex-col gap-5">
              <table className="table border-collapse border border-gray-400 w-full">
                <thead>
                  <tr>
                    <th className="border border-gray-400 text-start px-2">
                      Days
                    </th>
                    <th className="border border-gray-400 text-start px-2">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-400 px-2">
                      Tuesday - Friday
                    </td>
                    <td className="border border-gray-400 px-2">
                      3:00PM - 5:00PM
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-2">Suturday</td>
                    <td className="border border-gray-400 px-2">
                      3:00PM - 4:00PM
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-2">Sunday</td>
                    <td className="border border-gray-400 px-2">
                      10:00AM - 12:00PM
                    </td>
                  </tr>
                </tbody>
              </table>
              <p>
                <span className="font-bold text-xl">Location:</span> &nbsp;
                <a
                  href="google.com/maps/place/LIFESTYLE+GYM+AFRICA+LTD/@-1.9751643,30.1043124,17z/data=!4m6!3m5!1s0x19dca7d550cfb133:0x88ebf7bd430f750e!8m2!3d-1.9752133!4d30.104124!16s%2Fg%2F11nnz9nffz?entry=tts&g_ep=EgoyMDI1MTAyOS4yIPu8ASoASAFQAw%3D%3D&skid=157aec23-c9a6-425a-911b-5655f85fd83a"
                  className="text-blue-700"
                >
                  LIFESTYLE GYM AFRICA LTD, KK 15 RD, KIGALI, RWANDA
                </a>
              </p>
              <p>
                Suturday During Morning, Trainings takes place at Gatenga Kwa
                Carlos
              </p>
              <Button
                btnText="Join Us Now"
                className="bg-red-600 w-fi px- rounded py-2 text-white font-semibold"
              />
            </div>
            <div className="img flex-1">
              <img src={kyorugi} alt="" />
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Programs;
