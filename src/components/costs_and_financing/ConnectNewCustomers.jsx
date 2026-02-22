import React from 'react'
import mockup1 from '../../assets/costs_and_financing/mockup_1.png'
import mockup2 from '../../assets/costs_and_financing/mockup_2.png'
import { Button } from '../ui/button';

const ConnectNewCustomers = () => {
  return (
    <div className="py-20">
      <div className="w-4/5 mx-auto">
        <h2 className="uppercase text-5xl font-bold">
          Connect with new customers & grow your business
        </h2>
 
        {/* first part */}
        <div className="mt-16 flex items-center justify-between gap-4">
          <img src={mockup1} alt="mockup1" className="w-1/2" />

          <div className="flex flex-col gap-3 w-1/2">
            <h3 className="uppercase font-semibold text-4xl">
              Free Business Listing Page
            </h3>
            <p className="opacity-70">
              Having a presence on Builder talks helps you build trust with your
              potential customers 
            </p>

            <ul className="opacity-70 flex flex-col gap-3 mt-2">
              <li>
                Enrich your business details so that people can find you online
                easily
              </li>
              <li>
                Increase customer engagement by responding to their reviews and
                questions
              </li>
              <li>Upload photos and videos to showcase your business online</li>
            </ul>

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
                By continuing, you agree to our  Terms of Use ,  Privacy  &
                 Infringement Policy
              </p>
            </div>
          </div>
        </div>

        {/* second part */}
        <div className="mt-16 flex items-center justify-between gap-4">
          <div className="flex flex-col gap-3 w-1/2">
            <h3 className="uppercase font-semibold text-4xl">
              Builder talks Ads
            </h3>
            <p className="opacity-70">
              Get prominent display over your competitors and reach out to more
              customers.
            </p>

            <ul className="opacity-70 flex flex-col gap-3 mt-2">
              <li>
                Rank higher in search and get more exposure in front of your
                potential customers.
              </li>
              <li>
                Get customer details over SMS, email and push notification
              </li>
              <li>
                Get full access to competition trends and analytics dashboard
              </li>
            </ul>

            <div className="mt-4">
              <Button className="px-6">Advertise Now</Button>
            </div>
          </div>

          <img src={mockup2} alt="mockup1" className="w-1/2" />
        </div>
      </div>
    </div>
  );
}
 
export default ConnectNewCustomers
