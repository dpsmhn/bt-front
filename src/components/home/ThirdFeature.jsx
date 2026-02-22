import React from 'react'
import image from '../../assets/builder_talks_hero.jpeg'
import thirdFeature1 from '../../assets/third_feature_1.png'
import thirdFeature2 from "../../assets/third_feature_2.png";
import thirdFeature3 from "../../assets/third_feature_3.png";
import thirdFeature4 from "../../assets/third_feature_4.png";
import { LuStar } from 'react-icons/lu'
import { FaStar } from "react-icons/fa6";

const ThirdFeature = () => {

  const featureOptions = [
    {
      id: 1,
      image: thirdFeature1,
      location: "Vancouver",
      text: "Bathroom Renovations",
    },
    {
      id: 2,
      image: thirdFeature2,
      location: "Toronto",
      text: "Install Asphalt Shingle Roofing",
    },
    {
      id: 3,
      image: thirdFeature3,
      location: "Montreal",
      text: "Trim or Remove Trees  or Shrubs",
    },
    {
      id: 4,
      image: thirdFeature4,
      location: "Victoria",
      text: "Local Moving Services",
    },
  ];

  return (
    <div className="py-16">
      <div className="w-4/5 mx-auto">
        <h2 className="font-semibold text-3xl uppercase">
          Our Top Rating Projects
        </h2>

        <div className="grid lg:grid-cols-4 gap-4 mt-6">
          {featureOptions.map((option, index) => {
            return (
              <div
                key={index}
                className="border rounded-lg flex flex-col justify-end gap-5 h-[300px]"
                style={{
                  backgroundImage: `linear-gradient(to bottom , rgba(255,255,255,0.1), rgba(0,0,0,0.7)), url(${option.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                <div className='px-4 py-4 text-sm'>
                    <div className='flex items-center gap-3'>
                        <p className='px-6 py-1.5 text-white rounded-sm bg-primary'>{option.location}</p>
                        <div className='flex items-center gap-1.5'>
                          <FaStar className='size-4 text-yellow-500'/>
                          <p className='text-sm text-white'>5/5</p>
                        </div>
                    </div>
                    <p className='text-white mt-2'>{option.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ThirdFeature