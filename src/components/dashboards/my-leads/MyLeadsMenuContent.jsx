import React from "react";
import UpgradeAccountSection from "../dashboard-menu/UpgradeAccountSection";
import AllLeadsContent from "./ActiveLeadsContent";

const MyLeadsMenuContent = () => {
  return (
    <div className="flex flex-col h-full">
      {/* Upgrade Section */}
      <UpgradeAccountSection />

      {/* Page Title */}
      <div className="mt-12 mb-6">
        <h2 className="text-2xl font-bold uppercase">My Leads</h2>
      </div>

      {/* Leads Content */}
      <div className="flex-grow">
        <AllLeadsContent />
      </div>
    </div>
  );
};

export default MyLeadsMenuContent;

// import React, { useState } from 'react'
// import UpgradeAccountSection from '../dashboard-menu/UpgradeAccountSection';
// import { Button } from '../../ui/button';
// import NewLeadsContent from './NewLeadsContent';
// import ActiveLeadsContent from './ActiveLeadsContent';
// import ArchivedLeadsContent from './ArchivedLeadsContent';

// const MyLeadsMenuContent = () => {
//     const [myLeadsTab,setMyLeadsTab] = useState('new')

//     const tabOptions = [
//       {
//         id: 1,
//         name: "new",
//         value: "new",
//       },
//       {
//         id: 2,
//         name: "active",
//         value: "active",
//       },
//       {
//         id: 3,
//         name: "archived",
//         value: "archived",
//       },
//     ];

//     const renderTabContent = ()=>{
//         switch (myLeadsTab){
//             case 'new':
//                 return <NewLeadsContent/>
//             case 'active':
//                 return <ActiveLeadsContent/>
//             case 'archived':
//                 return <ArchivedLeadsContent/>
//         }
//     }
//   return (
//     <div className="flex flex-col h-full">
//       <UpgradeAccountSection />

//       <div className="flex flex-grow">
//         {/* tabs */}
//         <div className="grid grid-cols-3 w-full h-fit uppercase text-xl font-semibold mt-12">
//             {
//                 tabOptions.map(tab=>{
//                     return (
//                       <div
//                         key={tab.id}
//                         className={`${
//                           tab.value === myLeadsTab && "border-b-[3px]"
//                         } flex items-center justify-center py-2 cursor-pointer hover:bg-gray-50`}
//                         onClick={()=>setMyLeadsTab(tab.value)}
//                       >
//                         <h4>{tab.name}</h4>
//                       </div>
//                     );
//                 })
//             }
//         </div>

//       </div>
//         {/* selected tab section */}
//             {
//                 renderTabContent()
//             }
//     </div>
//   );
// }

// export default MyLeadsMenuContent
