import { CheckCircle } from '@phosphor-icons/react';
import React from 'react'

const SearchCompletePage = () => {
  return (
    <div className="mt-20 py-20">
      <div className="bg-slate-100 py-16  flex flex-col items-center justify-center gap-4">
        <CheckCircle size={50} className="text-green-500" weight="fill" />
        <div className='flex flex-col items-center justify-center'>
          <h2 className="text-5xl font-bold text-primary">
            Your Service Request Was Sent!
          </h2>
          <p className="opacity-80 text-center mt-2">
            We're matching you with qualified pros. You'll receive an{" "}
            <b>email</b> when they respond.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SearchCompletePage
