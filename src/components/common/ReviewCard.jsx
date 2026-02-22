import React from "react";
import { Button } from "../ui/button";
import { CaretRight, Chat, Star } from "@phosphor-icons/react";
import { RiShareForwardLine } from "react-icons/ri";

const ReviewCard = ({ review, role }) => {
  return (
    <div className="py-6 flex items-start justify-between gap-20 border-b">
      {/* LEFT - Customer Info */}
      <div className="flex items-start gap-4">
        <div className="size-20 rounded-lg bg-black text-white flex items-center justify-center text-xl font-bold">
          {review?.customer
            ? `${review.customer.first_name?.charAt(0) ?? ""}${
                review.customer.last_name?.charAt(0) ?? ""
              }`
            : "U"}
        </div>

        <div>
          <h3 className="uppercase text-2xl font-semibold">
            {review.customer?.first_name} {review.customer?.last_name}
          </h3>

          <p className="text-subtext text-sm">
            Joined {new Date(review.customer?.created_at).toLocaleDateString()}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-2">
            {Array.from({ length: review.rating }).map((_, index) => (
              <Star
                key={index}
                weight="fill"
                className="text-yellow-500"
                size={18}
              />
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT - Review Content */}
      <div className="flex flex-col gap-3 w-[60%]">
        <div>
          <h4 className="text-xl uppercase font-semibold">
            {review.quote?.category_relation?.name}
          </h4>

          <p className="rounded-md w-fit py-1 px-2 bg-primary text-white text-sm">
            {new Date(review.created_at).toLocaleDateString()}
          </p>
        </div>

        <p className="text-subtext text-sm">{review.review}</p>

        {/* {role === "vendor" && (
          <div className="flex items-center gap-6 mt-3">
            <Button variant="ghost">
              Comment <Chat size={18} />
            </Button>

            <Button variant="ghost">
              Share <RiShareForwardLine size={18} />
            </Button>
          </div>
        )} */}
      </div>
    </div>
  );
};

export default ReviewCard;

// import React from 'react'
// import { Button } from '../ui/button';
// import { CaretRight, Chat, Star } from '@phosphor-icons/react';
// import { RiShareForwardLine } from 'react-icons/ri';

// const ReviewCard = () => {
//   return (
//     <div className="py-5 flex items-start justify-between gap-28">
//       <div className="flex items-start gap-3">
//         <img
//           src="https://picsum.photos/200"
//           alt="image"
//           className="size-20 rounded-lg"
//         />
//         <div className="flex flex-col gap-1">
//           <h3 className="uppercase text-3xl font-semibold">Peter J.</h3>
//           <p className="text-subtext text-sm">Maple Ridge,BC</p>
//           <p className="text-subtext text-sm">Joined 2024/06/06</p>
//           <div className="flex items-center gap-1 mt-2">
//             {Array.from({ length: 5 }).map((_, index) => {
//               return (
//                 <div key={index} className="p-0.5 bg-gray-200">
//                   <Star weight="fill" className="text-yellow-500" size={16} />
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       <div className="flex flex-col gap-3">
//         <div>
//           <h4 className="text-2xl uppercase font-semibold">
//             Front Stairs Reno
//           </h4>
//           <p className="rounded-md w-fit py-1 px-2 bg-primary text-white text-sm">
//             2024/06/06
//           </p>
//         </div>
//         <p className="text-subtext text-sm">
//           Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus
//           suscipit quibusdam unde exercitationem
//         </p>

//         <div className="flex items-center gap-2">
//           <p className="text-subtext">Was this review helpful?</p>
//           <p className="bg-gray-200 text-sm rounded px-2">Yes</p>
//           <p className="bg-gray-200 text-sm rounded px-2">No</p>
//         </div>

//         <div className="flex items-center gap-8">
//           <Button variant={"ghost"}>
//             Job Price <CaretRight size={20} />
//           </Button>
//           <Button variant={"ghost"}>
//             Comment <Chat size={20} />
//           </Button>
//           <Button variant={"ghost"}>
//             Share <RiShareForwardLine size={20} />
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ReviewCard
