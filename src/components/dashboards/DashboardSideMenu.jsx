import React from "react";

const DashboardSidebar = ({ setTab, tab }) => {
  const role = localStorage.getItem("role");

  const menuItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "my-leads", label: "My Leads" },

    ...(role === "vendor"
      ? [
          { id: "all-reviews", label: "Reviews" },
          // { id: "request-a-review", label: "Request Review" },
          // { id: "listing-info", label: "Company Profile" },
          { id: "marketing-toolkit", label: "Marketing Toolkit" },
          { id: "edit-profile", label: "Edit Profile" },
        ]
      : []),

    ...(role === "customer"
      ? [{ id: "edit-profile", label: "Edit Profile" }]
      : []),
  ];

  return (
    <div className="border-r h-full p-4">
      {menuItems.map((item) => (
        <div
          key={item.id}
          onClick={() => setTab(item.id)}
          className={`p-3 rounded cursor-pointer transition ${
            tab === item.id ? "bg-gray-100 font-semibold" : "hover:bg-gray-50"
          }`}
        >
          {item.label}
        </div>
      ))}
    </div>
  );
};

export default DashboardSidebar;

// import { HandCoins, SpeakerHigh, UserCircle } from "@phosphor-icons/react";
// import { FileSearch, LayoutDashboard } from "lucide-react";
// import React, { useState, useEffect } from "react";

// const DashboardSideMenu = ({ setTab, tab }) => {
//   const menuItems = [
//     {
//       id: 1,
//       name: "Dashboard",
//       icon: LayoutDashboard,
//       tabUrl: "dashboard",
//     },
//     {
//       id: 2,
//       name: "My Leads",
//       icon: HandCoins,
//       tabUrl: "my-leads",
//     },
//     {
//       id: 3,
//       name: "Reviews",
//       icon: FileSearch,
//       tabUrl: "all-reviews",
//       subTabs: [
//         {
//           id: "123",
//           name: "All reviews",
//           subTabUrl: "all-reviews",
//         },
//         {
//           id: "124",
//           name: "Request a review",
//           subTabUrl: "request-a-review",
//         },
//       ],
//     },
//     {
//       id: 4,
//       name: "Company Profile",
//       icon: UserCircle,
//       tabUrl: "listing-info",
//       subTabs: [
//         {
//           id: "4567",
//           name: "Listing Info",
//           subTabUrl: "listing-info",
//         },
//         {
//           id: "6786",
//           name: "Service Areas",
//           subTabUrl: "service-areas",
//         },
//         {
//           id: "54353",
//           name: "Categories & Tasks",
//           subTabUrl: "categories-and-tasks",
//         },
//         {
//           id: "4323",
//           name: "Galleries",
//           subTabUrl: "galleries",
//         },
//       ],
//     },
//     {
//       id: 5,
//       name: "Marketing Toolkit",
//       icon: SpeakerHigh,
//       tabUrl: "marketing-toolkit",
//     },
//   ];

//   // State to track which menu item is expanded to show sub-tabs
//   const [expandedTab, setExpandedTab] = useState(null);

//   // If a tab with sub-tabs is selected, set the first sub-tab as the default
//   useEffect(() => {
//     const activeMenuItem = menuItems.find((item) => item.tabUrl === tab);
//     if (activeMenuItem && activeMenuItem.subTabs) {
//       setExpandedTab(activeMenuItem.tabUrl); // Expand this tab's sub-tabs
//     }
//   }, [tab]);

//   const handleMenuItemClick = (item) => {
//     if (item.subTabs) {
//       setExpandedTab(item.tabUrl); // Show sub-tabs for this item
//       setTab(item.subTabs[0].subTabUrl); // Set the first sub-tab as default
//     } else {
//       setExpandedTab(null); // Close sub-tabs if it's a simple tab
//       setTab(item.tabUrl);
//     }
//   };

//   const handleSubTabClick = (subTabUrl) => {
//     setTab(subTabUrl);
//   };

//   return (
//     <div className="flex flex-col gap-4 w-full">
//       <div className="flex flex-col gap-3 w-full items-center mt-4">
//         {menuItems.map((item) => (
//           <div key={item.id} className="w-full">
//             {/* Main Menu Item */}
//             <div
//               className={`flex items-center gap-2 hover:bg-orange-100 py-2 w-full cursor-pointer ${
//                 tab === item.tabUrl && !item.subTabs && "bg-orange-100"
//               }`}
//               onClick={() => handleMenuItemClick(item)}
//             >
//               <div className="w-[65%] mx-auto flex items-center justify-start gap-3">
//                 <item.icon size={24} />
//                 <p>{item.name}</p>
//               </div>
//             </div>

//             {/* Sub-tabs (only shown for items with subTabs) */}
//             {item.subTabs && expandedTab === item.tabUrl && (
//               <div className="">
//                 {item.subTabs.map((subTab) => (
//                   <div
//                     key={subTab.id}
//                     className={`flex text-sm pl-20 items-center gap-2 py-2 w-full cursor-pointer hover:bg-orange-50 ${
//                       tab === subTab.subTabUrl && "bg-orange-100"
//                     }`}
//                     onClick={() => handleSubTabClick(subTab.subTabUrl)}
//                   >
//                     <p>{subTab.name}</p>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default DashboardSideMenu;
