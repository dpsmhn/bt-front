import React, { useState } from 'react'
import UpgradeAccountSection from '../dashboard-menu/UpgradeAccountSection';
import ListingInfoTabContent from './ListingInfoTabContent';
import ServiceAreaTabContent from './ServiceAreaTabContent';
import CategoriesAndTasksContent from './CategoriesAndTasksContent';
import GalleriesTabContent from './GalleriesTabContent';

const ListingInfoContent = ({tab,setTab}) => {
  const [listingTab,setListingTab] = useState('listing-info')
  const tabOptions = [
    {
      id: 1,
      name: "Listing Info",
      value: "listing-info",
    },
    {
      id: 2,
      name: "Service Areas",
      value: "service-areas",
    },
    {
      id: 3,
      name: "Categories and Tasks",
      value: "categories-and-tasks",
    },
    {
      id: 4,
      name: "Galleries",
      value: "galleries",
    },
  ];

  const renderTabContent = ()=>{
    switch (tab) {
      case "listing-info":
        return <ListingInfoTabContent />;
      case "service-areas":
        return <ServiceAreaTabContent />;
      case "categroies-and-tasks":
        return <CategoriesAndTasksContent />;
      case "galleries":
        return <GalleriesTabContent />;
      default:
        return <ListingInfoTabContent />;
    }
  }

  return (
    <div>
      <UpgradeAccountSection />

      {/* tabs */}
      <div className="flex items-start gap-10 w-full h-fit uppercase text-xl font-semibold mt-12">
        {tabOptions.map((innerTab) => {
          return (
            <div
              key={innerTab.id}
              className={`${
                innerTab.value === tab
                  ? "border-b-[3px] opacity-100 border-orange-500"
                  : "opacity-70"
              } flex items-center justify-center py-1.5 px-2 cursor-pointer hover:bg-gray-50`}
              onClick={() => setTab(innerTab.value)}
            >
              <h4>{innerTab.name}</h4>
            </div>
          );
        })}
      </div>

      {/* tabs content */}
      {
        renderTabContent()
      }
    </div>
  );
}

export default ListingInfoContent
