import React, { useEffect, useState } from "react";
import ReviewCard from "../../common/ReviewCard";
import api from "../../../lib/api";

const AllReviewsContent = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const endpoint =
        role === "vendor" ? "/vendor/reviews" : "/customer/reviews";

      const res = await api.get(endpoint);

      if (res.data.status === 1) {
        setReviews(res.data.reviews);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading reviews...</p>;

  return (
    <div className="mt-6">
      {reviews.length === 0 ? (
        <p className="text-gray-400">No reviews yet.</p>
      ) : (
        <div className="divide-y">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} role={role} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllReviewsContent;

// import React from 'react'
// import { Button } from '../../ui/button';
// import ReviewCard from '../../common/ReviewCard';

// const AllReviewsContent = () => {
//   return (
//     <div className="">
//       {/* <div className="flex flex-col gap-2">
//         <Button className="rounded-lg w-[200px]">Request a Review</Button>
//         <p className="text-sm opacity-70">Reviews</p>
//       </div> */}
//       <div className='divide-y mt-6'>
//         {Array.from({ length: 2 }).map((_, index) => {
//           return <ReviewCard key={index} />;
//         })}
//       </div>
//     </div>
//   );
// }

// export default AllReviewsContent;
