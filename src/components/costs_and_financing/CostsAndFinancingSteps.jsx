import React from 'react'
import Step1Image from '../../assets/costs_and_financing/step1.png'

const CostsAndFinancingSteps = () => {
  return (
    <div className="h-[100dvh] py-16">
      <div className="w-4/5 mx-auto">
        <h2 className="text-5xl font-bold uppercase">
          Get a FREE Business Listing in 3 Simple Steps
        </h2>

        <div className="grid grid-cols-3 gap-3 mt-8">
          <div className="flex flex-col gap-6">
            <img src={Step1Image} alt="" />
            <div className="flex flex-col gap-2">
              <p className="opacity-70">Step 1</p>
              <h3 className="uppercase text-3xl font-bold">Create Account</h3>
              <p className="opacity-70">
                Enter your mobile number to get started
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <img src={Step1Image} alt="" />
            <div className="flex flex-col gap-2">
              <p className="opacity-70">Step 1</p>
              <h3 className="uppercase text-3xl font-bold">Create Account</h3>
              <p className="opacity-70">
                Enter your mobile number to get started
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <img src={Step1Image} alt="" />
            <div className="flex flex-col gap-2">
              <p className="opacity-70">Step 1</p>
              <h3 className="uppercase text-3xl font-bold">Create Account</h3>
              <p className="opacity-70">
                Enter your mobile number to get started
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CostsAndFinancingSteps
