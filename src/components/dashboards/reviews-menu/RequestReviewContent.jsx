import React from 'react'
import ReviewRequestForm from './ReviewRequestForm'
import { Button } from '../../ui/button'

const RequestReviewContent = () => {
  return (
    <div>
      {/* header */}
      <div className="flex flex-col gap-3">
        <h3 className="text-3xl uppercase font-semibold">Review Requests</h3>
        <p className="text-sm w-[60%] opacity-70">
          Reviews are your key to winning homeowner trust.Enter a recent
          customer’s contact info and we’ll ask them to leave you a review.
        </p>
      </div>

      {/* review request form */}
      <div className="mt-8">
        <h3 className="text-3xl uppercase font-semibold">Review Requests</h3>
        <div className="w-[80%]">
          <ReviewRequestForm />
          <p className="w-1/2 text-sm text-subtext mt-4">
            If you prefer to email your customers directly, you can copy
            andpaste this link to send them directly to your page to write a
            review:
          </p>

          <div className="border rounded-lg flex items-center w-1/2 mt-4">
            <p className='truncate px-3 text-sm text-subtext'>
              https://homestars.com/companies/2991195-rajpreet-renovations/reviews/new
            </p>
            <Button className='px-8'>Copy</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RequestReviewContent
