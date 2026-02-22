import React from 'react'

const FindProSection = () => {
  return (
    <div className="flex lg:justify-end w-full lg:flex-row flex-col items-center pb-16">
      <div className='lg:w-[90%] w-full flex items-center justify-between'>
        <div className="border hidden lg:block"></div>
        <div className="py-12 lg:w-[73%] flex items-center justify-center px-10 bg-blue-100">
          <div className="flex items-center lg:flex-row flex-col justify-between gap-6">
            <div>
              <h2 className="text-4xl text-center lg:text-start lg:text-5xl font-bold">
                NEED HELP FINDING THE RIGHT PRO?
              </h2>
              <p className="lg:w-[70%] text-center lg:text-start opacity-70 mt-2">
                Let us do the work for you. Simply describe your project and
                we'll connect you with 3-5 top rated pros.
              </p>
            </div>
            <button className="px-8 py-2.5 rounded text-white bg-primary">
              Find Me Pros
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FindProSection
