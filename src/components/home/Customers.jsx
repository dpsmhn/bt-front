import React from 'react'
import backgroundImage from "../../assets/customers_bg.png"; 
import image from '../../assets/builder_talks_hero.jpeg'
import customerProfile from '../../assets/customer_profile.svg'
import quote from '../../assets/quotes.png'
import { LuArrowRight,LuArrowLeft } from "react-icons/lu";
import CustomerCarousel from './customer_carousel/CustomerCarousel';

const Customers = () => {
  const OPTIONS = {};
  const SLIDE_COUNT = 5;
  const SLIDES = Array.from(Array(SLIDE_COUNT).keys());
  return (
    <div
      className="py-16"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="w-4/5 mx-auto relative">
        <h2 className="font-semibold text-3xl uppercase text-center lg:text-start">
          Our Happy Customers
        </h2>

        {/* <div className="flex items-start mt-6 gap-16">
          <div className="flex flex-col gap-8">
            <img
              src={image}
              alt=""
              className="w-24 h-20 rounded-sm -rotate-6 object-cover"
            />

            <img
              src={image}
              alt=""
              className="w-32 h-20 rounded-sm object-cover mx-10"
            />
          </div>

          <div className="">
            <div className="w-[70%] py-3">
              <img src={quote} alt="quotes" className="w-12 h-9 rotate-180" />
            </div>
            <div className="flex items-center gap-2">
              <img
                src={customerProfile}
                alt="customer profile"
                className="size-12 object-cover"
              />
              <div>
                <p className="font-semibold uppercase">Ed Strickland</p>
                <p className="opacity-70 text-sm">Calgary, Alberta</p>
              </div>
            </div>
            <p className="mt-3 w-[70%]">
              "Picked a plumbing contractor, based on builder talks high
              ratings, to replace an aging hot water tank...choice did not
              disappoint, Duke's Plumbing in Calgary provided me with excellent
              service is all ways!"
            </p>
            <div className="w-[70%] py-3 flex items-center justify-end">
              <img src={quote} alt="quotes" className="w-12 h-9 rotate-0" />
            </div>
          </div>

          <div className="flex flex-col gap-8 items-center justify-center absolute right-5">
            <img
              src={image}
              alt=""
              className="size-20 rounded-sm object-cover"
            />

            <div className="flex items-center gap-10">
              <img
                src={image}
                alt=""
                className="size-20 rounded-sm object-cover"
              />
              <img
                src={image}
                alt=""
                className="size-28 rounded-sm object-cover"
              />
            </div>
          </div>
        </div> */}

        <CustomerCarousel slides={SLIDES} options={OPTIONS} />
      </div>
    </div>
  );
}

export default Customers
