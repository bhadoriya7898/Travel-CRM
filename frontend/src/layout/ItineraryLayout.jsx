import { MdKeyboardArrowDown, MdKeyboardArrowLeft } from "react-icons/md";
import { Link, NavLink, Outlet, useParams } from "react-router-dom";
import Button from "../components/ui/Button";
import { BiShareAlt } from "react-icons/bi";
import { ShareItinerary } from "../components/subComponents/ItineraryBuildForms/ShareItinerary";
import { useState } from "react";
import { BiExport } from "react-icons/bi";
import ExportItineraryModel from "../components/subComponents/ExportItineraryModel";

const ItineraryLayout = () => {
  const { itineraryId } = useParams();
  const [shareItinerary, setShareItinerary] = useState(false);
  const [isExport, setIsExport] = useState(false);

  return (
    <section className="flex w-full flex-col  gap-[35px] ">
      {/* First Div Of Itinerary Build  Page */}
      <div className="flex flex-wrap gap-[20px] justify-between min-h-[72px] rounded-[20px]  items-center p-[20px] border-1 border-border-color text-text-primary bg-white">
        <div>
          <Link className="flex flex-row gap-[10px] " to={"/itineraries"}>
            <Button className="!w-[32px] !h-[32px]">
              <MdKeyboardArrowLeft />
            </Button>
            <span className="font-outfit font-medium text-[24px]">
              Itineraries
            </span>
          </Link>
        </div>

        <div className="flex flex-row gap-[10px]">
          <NavLink
            to={`/itinerary-build/${itineraryId}`}
            className={({ isActive }) =>
              `${
                isActive ? "bg-primary/20 " : ""
              } text-text-primary min-w-[64px] min-h-[27px] rounded-[6px] p-[6px] text-center cursor-pointer`
            }
          >
            Build
          </NavLink>
          <NavLink
            to={`/itinerary-price/${itineraryId}`}
            className={({ isActive }) =>
              `${
                isActive ? "bg-primary/20 " : ""
              } text-text-primary min-w-[64px] min-h-[27px] rounded-[6px] p-[6px] text-center cursor-pointer`
            }
          >
            Pricing
          </NavLink>
          <NavLink
            to={`/itinerary-final/${itineraryId}`}
            className={({ isActive }) =>
              `${
                isActive ? "bg-primary/20 " : ""
              } text-text-primary min-w-[64px] min-h-[27px] rounded-[6px] p-[6px] text-center cursor-pointer`
            }
          >
            Final
          </NavLink>
        </div>

        <div className="flex flex-row gap-[20px] ">
          {/* <span className="flex flex-row gap-[10px]">Quotation</span> */}
          <span
            onClick={() => setIsExport(true)}
            className="flex flex-row gap-[4px] items-center cursor-pointer"
          >
            <BiExport />
            Export
          </span>
          <span
            onClick={() => setShareItinerary(true)}
            className="flex flex-row gap-[4px] items-center cursor-pointer"
          >
            <BiShareAlt /> Share
          </span>
        </div>
      </div>

      <Outlet />

      {shareItinerary && (
        <ShareItinerary
          onChange={() => setShareItinerary(!shareItinerary)}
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
