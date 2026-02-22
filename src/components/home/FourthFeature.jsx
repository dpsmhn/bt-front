import React from 'react'
import searchIcon from "../../assets/icons/search_icon.svg";
import image from "../../assets/builder_talks_hero.jpeg";
import fourthFeature1 from '../../assets/fourth_feature_1.png'
import fourthFeature2 from "../../assets/fourth_feature_2.png";
import fourthFeature3 from "../../assets/fourth_feature_3.png";
import fourthFeature4 from "../../assets/fourth_feature_4.png";
import fourthFeature5 from "../../assets/fourth_feature_5.png";

const FourthFeature = () => {
  const featureOptions = [
    {
      id: 1,
      image: fourthFeature2,
      text: "Cleaning Service",
    },
    {
      id: 2,
      image: fourthFeature1,
      text: "Basement Renovation",
    },
    {
      id: 1,
      image: fourthFeature3,
      text: "Chimney build & Repair",
    },
    {
      id: 1,
      image: fourthFeature4,
      text: "Construction & Renovations",
    },
    {
      id: 1,
      image: fourthFeature5,
      text: "Landscape & Garden",
    },
  ];
  return (
    <div className="pb-16">
      <div className="w-4/5 mx-auto">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-0 items-center justify-center lg:justify-between">
          <div className="flex flex-col gap-1.5">
            <h3 className="uppercase text-3xl font-semibold text-center lg:text-start">
              Browse Pros in your area
            </h3>
            <p className="opacity-70 text-sm text-center">
              See full list of companies reviewed by homeowners
            </p>
          </div>
          <div className="flex items-end">
            <input
              type="text"
              placeholder="Pincode"
              className="text-sm bg-transparent border-b border-[#303030] outline-none py-2 w-[280px]"
            />
            <button className="bg-primary rounded-md p-2.5">
              <img src={searchIcon} alt="search icon" className="size-5" />
            </button>
          </div>
          <button className="bg-primary rounded-md px-8 py-2.5 text-sm text-white">
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-2 mt-10 items-start">
          {featureOptions.map((item, index) => {
            return (
              <div
                key={index}
                className="p-2 flex flex-col gap-3 items-center justify-center"
              >
                
                <img src={item.image} alt="image" className="rounded-full object-cover lg:size-48" />
                <p className='text-sm text-center'>{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default FourthFeature
