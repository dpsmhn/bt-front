import React from "react";
import image from "../../assets/builder_talks_hero.jpeg";
import SecondFeatureItem from "./SecondFeatureItem";
import BackgroundImage from "../../assets/second_feature_bg.jpeg";
import ServiceIcon from "../../assets/icons/service_icon.svg";
import ContactIcon from "../../assets/icons/contact_icon.svg";
import ScheduleIcon from "../../assets/icons/schedule_icon.svg";
import GetServicesIcon from "../../assets/icons/get_services_icon.svg";

const SecondFeature = () => {

    const featuresItems = [
      {
        id: 1,
        title: "Select Services",
        description: "Tell us about your project, and we'll match you",
        image: ServiceIcon,
      },
      {
        id: 2,
        title: "Schedule Meeting",
        description: "Tell us about your project, and we'll match you",
        image: ScheduleIcon,
      },
      {
        id: 3,
        title: "Contact with team",
        description: "Tell us about your project, and we'll match you",
        image: ContactIcon,
      },
      {
        id: 4,
        title: "Get Services",
        description: "Tell us about your project, and we'll match you",
        image: GetServicesIcon,
      },
    ];

  return (
    <div
      className="h-[1300px]  lg:pt-0 lg:h-[400px] lg:pb-32 flex items-center justify-center"
      style={{
        backgroundImage: `url(${BackgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="w-4/5">
        <h2 className="font-semibold text-3xl uppercase">
          See Our Working Process How We Manage
        </h2>

        <div className="relative mt-6 h-full">
          <div className="border border-black mx-10 rounded-md h-[1050px] lg:h-[130px] border-dashed"></div>
          <div className="absolute -top-10 lg:top-32 left-0 right-0 bottom-0 flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 w-full">
              {featuresItems.map((item, index) => {
                return <SecondFeatureItem key={index} item={item} />;
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecondFeature;
 