import React from 'react'
import { Button } from '../../ui/button';

const ArchivedLeadsContent = () => {
  return (
    <div className="h-full">
      <p className="mt-3">Archived Leads (0)</p>
      <div className="h-full flex flex-col gap-8 items-center justify-center">
        <p className="text-2xl font-semibold">
          You have no Archived leads at this moment
        </p>
        <p className="opacity-70 text-sm w-[60%] text-center">
          98% of homeowners said they read reviews before going ahead with the
          hiringprocess. Your next potential job could be just a review away!
        </p>
        <Button className="w-[250px]">Request a Review</Button>
      </div>
    </div>
  );
}

export default ArchivedLeadsContent
