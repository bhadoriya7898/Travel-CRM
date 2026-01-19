// src/pages/Queries/QueryCard.jsx
import { Link } from "react-router-dom";
import { IoCalendarClear, IoLogoWhatsapp, IoMail } from "react-icons/io5";
import { MdCall, MdOutlineEdit, MdRemoveRedEye } from "react-icons/md";
import { FaNoteSticky } from "react-icons/fa6";
import { GoClock } from "react-icons/go";

import Button from "../../components/ui/Button";
import DashLine from "../../components/minorComponent/DashLine";
import AssignStaffPopover from "./AssignStaffPopover";
import ProposalsRow from "./ProposalsRow";
import { useSelector } from "react-redux";

const statusStyles = {
  new: "bg-[#655BE6]/20",
  active: "bg-[#0CB5B5]/20",
  no_connect: "bg-[#0025C6]/20",
  hot_lead: "bg-[#E45555]/20",
  follow_up: "bg-[#FF6600]/20",
  proposal_sent: "bg-[#CC00A9]/20",
  future_plan: "bg-[#FFC107]/20",
  confirmed: "bg-[#46CD93]/20",
  cancelled: "bg-[#6C757D]/20",
  invalid: "bg-[#F9392F]/20",
};

const statusLabels = {
  new: "New",
  active: "Active",
  no_connect: "No Connect",
  hot_lead: "Hot Lead",
  follow_up: "Follow Up",
  proposal_sent: "Proposal Sent",
  future_plan: "Future Plan",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
  invalid: "Invalid",
};

const QueryCard = ({
  query,
  control,
  register,
  setValue,
  assignToRoles,
  assignToModel,
  setAssignToModel,
  viewProposal,
  setViewProposal,
  updateAssignTo,
  handleWhatsappShare,
  handleEmailShare,
  onEdit,
  formatDate,
  getTimeFromTimestamp,
}) => {
  const lastFollowup = query?.followups?.[query?.followups.length - 1];
  const lastNote = query?.notes?.[query?.notes.length - 1];

  const statusClass = statusStyles[query?.status] || "bg-gray-200";
  const statusLabel = statusLabels[query?.status] || query?.status;

  const userType = useSelector((state) => state.auth.user.userType);

  return (
    <div className="flex flex-col gap-[20px]">
      <div className="w-full flex flex-col gap-[10px]">
        <div className="bg-primary/10 hover:bg-primary/20 flex flex-col p-[10px] rounded-[15px] gap-[24px]">
          <div className="flex flex-row w-full flex-wrap items-center justify-between gap-[10px]">
            <input className="accent-primary" type="checkbox" />

            <div className="flex flex-col text-center">
              <Link
                to={`queries-details/${query?._id}?active=queryDetails`}
                className="text-primary font-medium font-outfit inline-flex items-center gap-[5px]"
              >
                {query?.count}
              </Link>
              <span
                className={`${statusClass} rounded-[4px] px-[6px] capitalize font-medium`}
              >
                {statusLabel}
              </span>
            </div>

            <div className="flex flex-col gap-[7px]">
              <span className="text-text-primary font-medium font-outfit inline-flex items-center gap-[5px] capitalize">
                {query?.firstName} ({query?.type})
              </span>
              <span className="text-text-secondary">{query?.mobile}</span>
            </div>

            <div className="flex flex-col gap-[7px]">
              <span className="text-text-primary font-medium font-outfit inline-flex items-center gap-[5px]">
                Destination
              </span>
              <span className="!bg-[#DADBDF] rounded-[4px] px-[4px] text-center w-fit font-medium capitalize">
                {query?.destination}
              </span>
            </div>

            <div className="flex flex-col gap-[7px]">
              <span className="text-text-primary font-medium font-outfit inline-flex items-center gap-[5px]">
                <IoCalendarClear size={18} />
                {formatDate(query?.fromDate)}
              </span>
              <span className="text-text-secondary">
                Till {formatDate(query?.toDate)}
              </span>
            </div>

            <div className="flex flex-col gap-[7px]">
              <span className="text-text-primary font-medium font-outfit inline-flex items-center gap-[5px]">
                <MdCall size={18} />
                <p
                  className={
                    lastFollowup?.confirmed ? "line-through" : undefined
                  }
                >
                  {lastFollowup?.description || "No Task"}
                </p>
              </span>
              <span className="text-text-primary font-medium font-outfit inline-flex items-center gap-[5px]">
                <FaNoteSticky size={18} />
                {lastNote?.text || "No Notes"}
              </span>
            </div>

            <div className="flex flex-row gap-[4px]">
              <Link to={`queries-details/${query?._id}?active=queryDetails`}>
                <Button className="!bg-[#DADBDF]">
                  <MdRemoveRedEye size={20} />
                </Button>
              </Link>
              <Button onClick={() => onEdit(query)} className="!bg-[#DADBDF]">
                <MdOutlineEdit size={20} />
              </Button>
              <Button
                onClick={() => handleWhatsappShare(query?._id)}
                className="!bg-[#DADBDF]"
              >
                <IoLogoWhatsapp size={20} />
              </Button>
              <Button
                onClick={() => handleEmailShare(query?._id)}
                className="!bg-[#DADBDF]"
              >
                <IoMail size={20} />
              </Button>
            </div>
          </div>

          <DashLine />

          <div className="flex flex-row w-full flex-wrap items-start justify-between gap-[10px]">
            <div className="flex flex-col gap-[7px]">
              <h1 className="font-outfit font-normal text-[15px] text-text-secondary">
                Requirement
              </h1>
              <span className="text-text-primary font-medium capitalize">
                {query?.service}
              </span>
            </div>

            <div className="flex flex-col gap-[7px]">
              <h1 className="font-outfit font-normal text-[15px] text-text-secondary">
                {query?.email}
              </h1>
              <span className="text-text-primary font-medium capitalize">
                {query?.leadSource?.name}
              </span>
            </div>

            <div className="flex flex-col gap-[7px]">
              <h1 className="font-outfit font-normal text-[15px] text-text-secondary">
                Travellers
              </h1>
              <span className="text-text-primary font-medium">
                {query?.adult} Adult {query?.child} Child {query?.infant} Infant
              </span>
            </div>

            <div className="flex flex-col gap-[7px]">
              <h1 className="font-outfit font-normal text-[15px] text-text-secondary inline-flex items-center gap-[4px]">
                <GoClock />
                Created
              </h1>
              <span className="text-text-primary font-medium">
                {formatDate(query?.createdAt)}
              </span>
            </div>

            <div className="flex flex-col gap-[7px]">
              <h1 className="font-outfit font-normal text-[15px] text-text-secondary">
                Last Updated
              </h1>
              <span className="text-text-primary font-medium">
                {formatDate(query?.updatedAt)}{" "}
                {getTimeFromTimestamp(query?.updatedAt)}
              </span>
            </div>
            {(userType === "admin" || userType === "manager") && (
              <AssignStaffPopover
                query={query}
                control={control}
                register={register}
                setValue={setValue}
                assignToRoles={assignToRoles}
                assignToModel={assignToModel}
                setAssignToModel={setAssignToModel}
                updateAssignTo={updateAssignTo}
              />
            )}
          </div>
        </div>

        <ProposalsRow
          query={query}
          viewProposal={viewProposal}
          setViewProposal={setViewProposal}
        />
      </div>

      <DashLine />
    </div>
  );
};

export default QueryCard;
