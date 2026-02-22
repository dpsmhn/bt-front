import React from 'react'

const CTA = () => {
  return (
    <div className="py-16">
      <div className="w-4/5 mx-auto flex flex-col items-center justify-center">
        <h2 className="font-bold text-4xl uppercase">
          Are you a Home Service Pro?
        </h2>
        <div className="flex items-center flex-col lg:flex-row mt-6 lg:ml-28 w-full lg:w-auto gap-3 lg:gap-0">
          <input
            type="text"
            placeholder="Enter email"
            className="bg-[#F0F1F3] outline-none py-3 px-4 rounded-l-sm lg:w-[450px] w-full"
          />
          <button className='text-white py-3 px-10 rounded-sm bg-primary w-full lg:w-auto'>Submit</button>
        </div>
      </div>
    </div>
  );
}

export default CTA
