import React from 'react'
import Header from './Header';
import backgroundImage from "../../assets/builder_talks_hero.jpeg";

import StaggeredDropDown from '../ui/DropDown';
import engineer from '../../assets/icons/engineer.svg'
import homeCleaner from '../../assets/icons/home_cleaner.svg'
import flooring from '../../assets/icons/flooring.svg'
import electrician from '../../assets/icons/electricians.svg'
import landscaping from '../../assets/icons/landscaping.svg'
import movers from '../../assets/icons/movers.svg'
import addBusiness from '../../assets/icons/add_business_icon.svg'
import businessAccount from "../../assets/icons/business_account_icon.svg";
import claimBusiness from "../../assets/icons/claim_business_icon.svg";
import HeroSearch from '../HeroSearch';

const Hero = () => {
  const firstDropdownOptions = [
    {
      id: 1,
      title: "Contractors",
      icon: engineer,
    },
    {
      id: 2,
      title: "Home Cleaners",
      icon: homeCleaner,
    },
    {
      id: 3,
      title: "Flooring",
      icon: flooring,
    },
    {
      id: 4,
      title: "Electricians",
      icon: electrician,
    },
    {
      id: 5,
      title: "Landscaping",
      icon: landscaping,
    },
    {
      id: 6,
      title: "Movers",
      icon: movers,
    },
  ];

  const secondDropDownOptions = [
    {
      id: 1,
      title: "Add a Business",
      icon: addBusiness,
    },
    {
      id: 2,
      title: "Claim your business",
      icon: claimBusiness,
    },
    {
      id: 3,
      title: "Log in to Business Account",
      icon: businessAccount,
    },
  ];
  return (
    <div
      className="h-screen relative"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.65)",
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
        }}
      ></div>
      <div className="h-full w-full flex flex-col justify-center items-center relative">
        <h1 className="uppercase text-white text-center leading-[50px] text-5xl font-bold">
          Get Matched with Local <br /> Pros for your next{" "}
          <span className="text-primary">home project</span>{" "}
        </h1>

        {/* <div className="flex items-center rounded-md mt-4">
          <div className="rounded-lg h-full divide-x flex items-center flex-col lg:flex-row gap-4 lg:gap-0">
            <input
              type="text"
              placeholder="What service do you need?.."
              className="bg-transparent outline-none px-3 py-4 lg:w-[300px] bg-white rounded-l-lg"
            />
            <div className='flex items-center'>
              <input
                type="text"
                placeholder="Postal Code.."
                className="bg-transparent outline-none px-3 py-4 lg:w-[300px] bg-white "
              />
              <button className="bg-primary rounded-md p-4">
                <img src={searchIcon} alt="search icon" className="size-5" />
              </button>
            </div>
          </div>
        </div> */}

        <HeroSearch/>

        {/* <div className="flex items-center mt-6">
          <StaggeredDropDown
            title={"Building Services"}
            options={firstDropdownOptions}
          />
          <StaggeredDropDown
            title={"List your business"}
            options={secondDropDownOptions}
          />
        </div> */}
      </div>
    </div>
  );
}

export default Hero
