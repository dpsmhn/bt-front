// import React from 'react'
// import DashboardMenuFirstSection from './DashboardMenuFirstSection'
// import UpgradeAccountSection from './UpgradeAccountSection'
// import OnlineReputation from './OnlineReputation'
// import StarAndReviewsSection from './StarAndReviewsSection'
// import ExposureSection from './ExposureSection'
// import ConnectionsSection from './ConnectionsSection'

// const DasboardMenuContent = () => {
//   return (
//     <div className='flex flex-col gap-10'>
//       <DashboardMenuFirstSection/>
//       <UpgradeAccountSection/>
//       <OnlineReputation/>
//       <StarAndReviewsSection/>
//       <ExposureSection/>
//       <ConnectionsSection/>
//     </div>
//   )
// }

// export default DasboardMenuContent


import React from "react";
import VendorDashboard from "./VendorDashboard";
import CustomerDashboard from "./CustomerDashboard";

const DasboardMenuContent = () => {
  const role = localStorage.getItem("role");

  if (role === "vendor") {
    return <VendorDashboard />;
  }

  if (role === "customer") {
    return <CustomerDashboard />;
  }

  return null;
};

export default DasboardMenuContent;
