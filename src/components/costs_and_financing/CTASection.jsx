import React from "react";

import { Button } from "../ui/button";

import CtaImage from "../../assets/costs_and_financing/CTAImage.png";

const CTASection = () => {
  return (
    <div className="bg-blue-100 pt-10">
      <div className="w-4/5 mx-auto flex justify-between items-center gap-8">
        <div className="flex flex-col gap-3 w-1/2">
          <h3 className="text-3xl font-semibold">
            List your Business for Free on Builder talks today
          </h3>
          <div className="mt-4">
            <div className="border border-black p-1 flex items-center gap-2 rounded-lg">
              <input
                type="text"
                placeholder="Enter Mobile No...."
                className="bg-transparent py-1.5 outline-none w-full px-4 text-sm"
              />
              <Button className="px-6">Start Now</Button>
            </div>
            <p className="text-sm opacity-70 mt-2">
              By continuing, you agree to our Terms of Use, Privacy &
              Infringement Policy
            </p>
          </div>
        </div>
        <img src={CtaImage} alt="image" className="w-[450px]" />
      </div>
    </div>
  );
};

export default CTASection;
