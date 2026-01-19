// src/pages/Queries/ProposalsRow.jsx
import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";
import { CgDesktop } from "react-icons/cg";
import { FaRegCircleDot } from "react-icons/fa6";
import { TiTick } from "react-icons/ti";
import { daysFromDate } from "../../utils/daysFromDate";

const ProposalsRow = ({ query, viewProposal, setViewProposal }) => {
  const confirmedProposal = query?.proposals?.find((p) => p.confirmed);

  return (
    <div className="w-full">
      <span className="flex flex-row gap-[10px] items-center flex-wrap">
        <Button
          onClick={() =>
            setViewProposal((prev) => (prev === query._id ? null : query._id))
          }
          className="bg-primary/5"
        >
          <FaRegCircleDot /> View Proposal ({query?.proposals?.length || 0})
        </Button>

        {confirmedProposal?.itinerary?._id && (
          <h3 className="inline-flex items-center gap-[5px]">
            <CgDesktop />
            {confirmedProposal?.itinerary?.itineraryName} (
            {daysFromDate(
              confirmedProposal?.itinerary?.startDate,
              confirmedProposal?.itinerary?.endDate
            )}{" "}
            Days &{" "}
            {daysFromDate(
              confirmedProposal?.itinerary?.startDate,
              confirmedProposal?.itinerary?.endDate
            ) - 1}{" "}
            Nights) (₹
            {confirmedProposal?.itinerary?.priceDetails?.finalPrice})
            <TiTick size={20} className="text-primary" />
          </h3>
        )}
      </span>

      {viewProposal === query._id && (
        <div className="w-full max-w-[100px] p-[10px]">
          {query?.proposals?.map((proposal) => (
            <Link
              key={proposal?._id}
              to={`/proposal-build/${proposal?._id}/${query?._id}`}
              className="hover:text-primary m-[2px]"
            >
              <p className="inline whitespace-nowrap">
                {proposal?.itinerary?.itineraryName} &nbsp; (₹
                {proposal?.itinerary?.priceDetails?.finalPrice})
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProposalsRow;
