import { useState } from "react";
import { BiExport, BiShareAlt } from "react-icons/bi";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { Link, NavLink, Outlet, useParams } from "react-router-dom";
import { ShareProposal } from "../components/subComponents/ItineraryBuildForms/ShareItinerary";
import Button from "../components/ui/Button";
import ExportProposalItineraryModal from "../features/proposal/components/exportProposalItinerary/ExportProposalItineraryModal";

const ProposalLayout = () => {
  const { proposalId, queryId } = useParams();
  const [shareItinerary, setShareItinerary] = useState(false);
  const [isExport, setIsExport] = useState(false);

  return (
    <section className="flex w-full flex-col  gap-[35px] ">
      {/* First Div Of Itinerary Build  Page */}
      <div className="flex flex-wrap gap-[20px] justify-between min-h-[72px] rounded-[20px]  items-center p-[20px] border-1 border-border-color text-text-primary bg-white">
        <div>
          <Link
            className="flex flex-row gap-[10px] "
            to={`queries/queries-details/${queryId}`}
          >
            <Button className="!w-[32px] !h-[32px]">
              <MdKeyboardArrowLeft />
            </Button>
          </Link>
        </div>

        <div className="flex flex-row gap-[10px]">
          <NavLink
            to={`/proposal-build/${proposalId}/${queryId}`}
            className={({ isActive }) =>
              `${
                isActive ? "bg-primary/20 " : ""
              } text-text-primary min-w-[64px] min-h-[27px] rounded-[6px] p-[6px] text-center cursor-pointer`
            }
          >
            Build
          </NavLink>
          <NavLink
            to={`/proposal-price/${proposalId}/${queryId}`}
            className={({ isActive }) =>
              `${
                isActive ? "bg-primary/20 " : ""
              } text-text-primary min-w-[64px] min-h-[27px] rounded-[6px] p-[6px] text-center cursor-pointer`
            }
          >
            Pricing
          </NavLink>
          <NavLink
            to={`/proposal-final/${proposalId}/${queryId}`}
            className={({ isActive }) =>
              `${
                isActive ? "bg-primary/20 " : ""
              } text-text-primary min-w-[64px] min-h-[27px] rounded-[6px] p-[6px] text-center cursor-pointer`
            }
          >
            Final
          </NavLink>
        </div>

        <div className="flex flex-row gap-[20px]">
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
        <ShareProposal
          onChange={() => setShareItinerary(!shareItinerary)}
          proposalId={proposalId}
          queryId={queryId}
        />
      )}
      {isExport && (
        <ExportProposalItineraryModal
          onChange={() => setIsExport(false)}
          proposalId={proposalId}
          queryId={queryId}
        />
      )}
    </section>
  );
};

export default ProposalLayout;
