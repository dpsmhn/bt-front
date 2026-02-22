import React from 'react'

const SearchProjectHeader = () => {
  return (
    <div className='flex flex-col gap-2 items-center justify-center py-6'>
      <h2 className='text-5xl text-primary font-bold'>Tell us about your project</h2>
      <p className='opacity-70'>
        Let us know some details and we'll match you with Pros for you to
        compare
      </p>
    </div>
  );
}

export default SearchProjectHeader
