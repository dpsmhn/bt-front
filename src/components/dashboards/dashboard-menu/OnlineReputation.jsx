import { VerifiedIcon } from 'lucide-react';
import React from 'react'

const OnlineReputation = () => {
  return (
    <div className="grid grid-cols-2 gap-10">
      <div className="flex flex-col gap-2">
        <h3 className="uppercase font-bold text-2xl">Online Reputation</h3>
        <p className="opacity-70 text-sm">
          A strong online reputation helps you score more opportunities. At
          Builder talks, we help you build your online reputation with Star
          Score and Reviews so you can form strong homeowner connections.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="uppercase font-bold text-2xl">Not Yet Verified</h3>
        <div className='flex items-start gap-3'>
            <div className='rounded-full flex items-center gap-2 border-green-600 w-[250px] border px-2 py-1'>
                <VerifiedIcon size={20} className='text-yellow-500' />
                <p className='text-green-600 text-sm'>Get Verified</p>
            </div>
          <p className="opacity-70 text-sm">
            Earn homeowner trust, display your professional credibility, &
            qualify for HomeStars awards.
          </p>
        </div>
      </div>
    </div>
  );
}

export default OnlineReputation
