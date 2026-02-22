import React, { useEffect } from "react";
import { Button } from "../components/ui/button";
import { ScrollArea } from "../components/ui/scroll-area";
import DashboardSidebar from "../components/dashboards/DashboardSidebar";
import DasboardMenuContent from "../components/dashboards/dashboard-menu/DasboardMenuContent";
import { parseAsString, useQueryState } from "nuqs";
import MyLeadsMenuContent from "../components/dashboards/my-leads/MyLeadsMenuContent";
import AllReviewsContent from "../components/dashboards/reviews-menu/AllReviewsContent";
import RequestReviewContent from "../components/dashboards/reviews-menu/RequestReviewContent";
import ListingInfoContent from "../components/dashboards/company-profile/ListingInfoContent";
import MarketingToolkitContent from "../components/dashboards/marketing-toolkit/MarketingToolkitContent";
import EditProfileMenuContent from "../components/dashboards/edit-profile/EditProfileMenuContent";
import TopCategoriesReport from "../components/dashboards/reports/TopCategoriesReport";
import StatusReport from "../components/dashboards/reports/StatusReport";
import PerformanceReport from "../components/dashboards/reports/PerformanceReport";

const Dashboards = () => {
  const [tab, setTab] = useQueryState(
    "tab",
    parseAsString.withDefault("dashboard"),
  );

  const token = localStorage.getItem("session");
  const role = localStorage.getItem("role");
  const firstName = localStorage.getItem("first_name") || "";
  const lastName = localStorage.getItem("last_name") || "";

  // 🔒 Protect Route
  useEffect(() => {
    if (!token) {
      window.location.href = "/login";
    }
  }, [token]);

  const renderContent = () => {
    switch (tab) {
      case "dashboard":
        return <DasboardMenuContent />;

      case "my-leads":
        return <MyLeadsMenuContent />;

      case "reviews":
        return <AllReviewsContent />;

      /* ===== VENDOR ONLY ===== */
      case "all-reviews":
        return role === "vendor" ? <AllReviewsContent /> : null;

      case "request-a-review":
        return role === "vendor" ? <RequestReviewContent /> : null;

      case "report-top-categories":
        return <TopCategoriesReport />;

      case "report-status":
        return <StatusReport />;

      case "report-performance":
        return <PerformanceReport />;

      case "listing-info":
      case "service-areas":
      case "categories-and-tasks":
      case "galleries":
        return role === "vendor" ? (
          <ListingInfoContent setTab={setTab} tab={tab} />
        ) : null;

      case "marketing-toolkit":
        return role === "vendor" ? <MarketingToolkitContent /> : null;

      case "edit-profile":
        return <EditProfileMenuContent />;

      default:
        return <DasboardMenuContent />;
    }
  };

  return (
    <div className="mt-20 w-4/5 mx-auto py-16">
      <div className="border rounded-lg bg-white">
        {/* HEADER SECTION */}
        {tab === "dashboard" && (
          <div className="p-6 flex justify-between items-end border-b">
            <div className="space-y-1">
              <h3 className="uppercase font-bold text-3xl">
                <span className="dashboard_user">
                  {firstName} {lastName}
                </span>{" "}
                Dashboard
              </h3>

              <p className="text-sm opacity-70">
                Welcome to Builder Talks,{" "}
                <span className="dashboard_user">
                  {firstName} {lastName}
                </span>
              </p>
            </div>

            {/* Only Vendor sees stats buttons */}
            {role === "vendor" && (
              <div className="flex items-center gap-3">
                <Button className="bg-black hover:bg-black/90">
                  Year to Date
                </Button>
                <Button variant="outline">Month to Date</Button>
              </div>
            )}
          </div>
        )}

        {/* MAIN SECTION */}
        <div className="flex items-start gap-4">
          {/* SIDEBAR */}
          <div className="min-w-[250px] h-screen">
            <DashboardSidebar setTab={setTab} tab={tab} />
          </div>

          {/* CONTENT AREA */}
          <ScrollArea className="h-screen w-full p-6">
            {renderContent()}
          </ScrollArea>
        </div>
      </div>
    </div>
  );
};

export default Dashboards;

// import React, { useEffect } from "react";
// import { Button } from "../components/ui/button";
// import { ScrollArea } from "../components/ui/scroll-area";
// import DashboardSidebar from "../components/dashboards/DashboardSidebar";
// import DasboardMenuContent from "../components/dashboards/dashboard-menu/DasboardMenuContent";
// import { parseAsString, useQueryState } from "nuqs";
// import MyLeadsMenuContent from "../components/dashboards/my-leads/MyLeadsMenuContent";
// import AllReviewsContent from "../components/dashboards/reviews-menu/AllReviewsContent";
// import RequestReviewContent from "../components/dashboards/reviews-menu/RequestReviewContent";
// import ListingInfoContent from "../components/dashboards/company-profile/ListingInfoContent";
// import MarketingToolkitContent from "../components/dashboards/marketing-toolkit/MarketingToolkitContent";
// import EditProfileMenuContent from "../components/dashboards/edit-profile/EditProfileMenuContent";

// const Dashboards = () => {
//   const [tab, setTab] = useQueryState(
//     "tab",
//     parseAsString.withDefault("dashboard"),
//   );

//   const token = localStorage.getItem("session");
//   const firstName = localStorage.getItem("first_name") || "";
//   const lastName = localStorage.getItem("last_name") || "";

//   // 🔒 Protect Route
//   useEffect(() => {
//     if (!token) {
//       window.location.href = "/login";
//     }
//   }, [token]);

//   const renderContent = () => {
//     switch (tab) {
//       case "dashboard":
//         return <DasboardMenuContent />;

//       case "my-leads":
//         return <MyLeadsMenuContent />;

//       case "all-reviews":
//         return <AllReviewsContent />;

//       case "request-a-review":
//         return <RequestReviewContent />;

//       case "listing-info":
//       case "service-areas":
//       case "categories-and-tasks":
//       case "galleries":
//         return <ListingInfoContent setTab={setTab} tab={tab} />;

//       case "marketing-toolkit":
//         return <MarketingToolkitContent />;

//       case "edit-profile":
//         return <EditProfileMenuContent />;

//       default:
//         return <DasboardMenuContent />;
//     }
//   };

//   return (
//     <div className="mt-20 w-4/5 mx-auto py-16">
//       <div className="border rounded-lg bg-white">
//         {/* HEADER SECTION */}
//         {tab === "dashboard" && (
//           <div className="p-6 flex justify-between items-end border-b">
//             <div className="space-y-1">
//               <h3 className="uppercase font-bold text-3xl">
//                 <span className="dashboard_user">
//                   {firstName} {lastName}
//                 </span>{" "}
//                 Dashboard
//               </h3>

//               <p className="text-sm opacity-70">
//                 Welcome to Builder Talks,{" "}
//                 <span className="dashboard_user">
//                   {firstName} {lastName}
//                 </span>
//               </p>
//             </div>

//             <div className="flex items-center gap-3">
//               <Button className="bg-black hover:bg-black/90">
//                 Year to Date
//               </Button>
//               <Button variant="outline">Month to Date</Button>
//             </div>
//           </div>
//         )}

//         {/* MAIN SECTION */}
//         <div className="flex items-start gap-4">
//           {/* SIDEBAR */}
//           <div className="min-w-[250px] h-screen">
//             <DashboardSidebar setTab={setTab} tab={tab} />
//           </div>

//           {/* CONTENT AREA */}
//           <ScrollArea className="h-screen w-full p-6">
//             {renderContent()}
//           </ScrollArea>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboards;
