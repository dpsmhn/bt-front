import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Gear, QuestionMark, ChartBar } from "@phosphor-icons/react";
import { Button } from "../ui/button";
import HelpMenuDialog from "./edit-profile/HelpMenuDialog";
import DashboardSideMenu from "./DashboardSideMenu";

const DashboardSidebar = ({ setTab, tab }) => {
  const [helpDialogOpen, setHelpDialogOpen] = React.useState(false);
  const [openReports, setOpenReports] = React.useState(false);

  const role = localStorage.getItem("role");

  const firstName = localStorage.getItem("first_name") || "";
  const lastName = localStorage.getItem("last_name") || "";
  const companyName = localStorage.getItem("company_name") || "";

  const initials = (firstName?.charAt(0) || "") + (lastName?.charAt(0) || "");

  return (
    <div className="flex flex-col justify-between w-full shadow-md border-r rounded-r-md border-t">
      {/* ===============================
          TOP SECTION
      =============================== */}
      <div className="flex flex-col gap-4 py-6">
        {/* USER INFO */}
        <div className="flex flex-col items-center justify-center">
          <Avatar className="size-20">
            <AvatarImage src="" />
            <AvatarFallback className="text-xl font-semibold">
              {initials || "U"}
            </AvatarFallback>
          </Avatar>

          <div className="mt-4 text-center">
            <h3 className="text-2xl font-bold">
              {firstName} {lastName}
            </h3>

            {/* Show company only for vendor */}
            {role === "vendor" && (
              <p className="opacity-70 text-sm">{companyName}</p>
            )}
          </div>
        </div>

        {/* MAIN MENU */}
        <DashboardSideMenu setTab={setTab} tab={tab} />

        {/* ===============================
            REPORTS (VENDOR ONLY)
        =============================== */}
        {role === "vendor" && (
          <div className="px-4 mt-4">
            <div
              onClick={() => setOpenReports(!openReports)}
              className="flex items-center gap-2 cursor-pointer font-semibold text-gray-700 hover:text-black"
            >
              <ChartBar size={18} />
              Reports
            </div>

            {openReports && (
              <div className="ml-6 mt-2 space-y-2 text-sm">
                <div
                  onClick={() => setTab("report-top-categories")}
                  className={`cursor-pointer ${
                    tab === "report-top-categories"
                      ? "text-black font-semibold"
                      : "text-gray-500"
                  }`}
                >
                  Top Categories
                </div>

                <div
                  onClick={() => setTab("report-status")}
                  className={`cursor-pointer ${
                    tab === "report-status"
                      ? "text-black font-semibold"
                      : "text-gray-500"
                  }`}
                >
                  Requests by Status
                </div>

                <div
                  onClick={() => setTab("report-performance")}
                  className={`cursor-pointer ${
                    tab === "report-performance"
                      ? "text-black font-semibold"
                      : "text-gray-500"
                  }`}
                >
                  Performance
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ===============================
          BOTTOM SECTION
      =============================== */}
      <div className="border-t flex items-end justify-end px-5">
        <div className="flex items-center py-3 text-gray-500">
          <Button
            variant="ghost"
            size="icon"
            className="size-9 hover:bg-orange-100"
            onClick={() => setHelpDialogOpen(true)}
          >
            <QuestionMark size={20} />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className={`size-9 hover:bg-orange-100 ${
              tab === "edit-profile"
                ? "bg-orange-100 opacity-100 text-black"
                : ""
            }`}
            onClick={() => setTab("edit-profile")}
          >
            <Gear size={20} />
          </Button>
        </div>
      </div>

      {helpDialogOpen && (
        <HelpMenuDialog
          dialogOpen={helpDialogOpen}
          setDialogOpen={setHelpDialogOpen}
        />
      )}
    </div>
  );
};

export default DashboardSidebar;
