import { MdKeyboardArrowLeft } from "react-icons/md";
import { Link, NavLink, Outlet, useParams } from "react-router-dom";
import Button from "../components/ui/Button";
import { BiShareAlt, BiExport } from "react-icons/bi";
import { ShareItinerary } from "../components/subComponents/ItineraryBuildForms/ShareItinerary";
import { useState } from "react";
import ExportItineraryModel from "../components/subComponents/ExportItineraryModel";

const ItineraryLayout = () => {
  const { itineraryId } = useParams();
  const [shareItinerary, setShareItinerary] = useState(false);
  const [isExport, setIsExport] = useState(false);

  return (
    <section className="flex w-full flex-col gap-6 sm:gap-8 min-w-0">

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 rounded-2xl items-start p-4 sm:p-6 border border-border-color text-text-primary bg-white w-full min-w-0">

        {/* Back + Title */}
        <div className="flex items-center gap-3 min-w-0">
          <Link className="flex items-center gap-2" to={"/itineraries"}>
            <Button className="w-8 h-8 flex items-center justify-center">
              <MdKeyboardArrowLeft />
            </Button>
            <span className="font-outfit font-medium text-lg sm:text-xl lg:text-2xl">
              Itineraries
            </span>
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 w-full lg:w-auto">
          {[
            { label: "Build", path: `/itinerary-build/${itineraryId}` },
            { label: "Pricing", path: `/itinerary-price/${itineraryId}` },
            { label: "Final", path: `/itinerary-final/${itineraryId}` },
          ].map((tab) => (
            <NavLink
              key={tab.label}
              to={tab.path}
              className={({ isActive }) =>
                `${isActive ? "bg-primary/20" : ""}
                text-text-primary
                rounded-md
                px-4 py-2
                text-sm sm:text-base
                text-center
                cursor-pointer
                w-full sm:w-auto`
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <button
            onClick={() => setIsExport(true)}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-sm font-medium w-full sm:w-auto"
          >
            <BiExport />
            Export
          </button>

          <button
            onClick={() => setShareItinerary(true)}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-sm font-medium w-full sm:w-auto"
          >
            <BiShareAlt />
            Share
          </button>
        </div>
      </div>

      {/* Page Content */}
      <div className="w-full min-w-0">
        <Outlet />
      </div>

      {/* Modals */}
      {shareItinerary && (
        <ShareItinerary
          onChange={() => setShareItinerary(false)}
          branch={""}
          itineraryId={itineraryId}
        />
      )}

      {isExport && (
        <ExportItineraryModel
          onChange={() => setIsExport(false)}
          itineraryId={itineraryId}
        />
      )}
    </section>
  );
};

export default ItineraryLayout;