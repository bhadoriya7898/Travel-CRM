import { IoIosCall } from "react-icons/io";
import { GoClock } from "react-icons/go";
import Button from "../../../components/ui/Button";
import formatDate from "../../../utils/formateDate";
import DashLine from "../../../components/minorComponent/DashLine";

const FollowupsCard = ({ followups }) => (
  <div className="flex flex-1 max-w-full sm:max-w-auto sm:min-w-[380px] min-h-[496px] flex-col gap-[15px] p-[10px] border-1 border-border-color rounded-[20px] bg-white">
    <h1 className="font-outfit text-[32px] font-medium text-text-primary">
      Task / Followup&apos;s
    </h1>
    <div className="flex flex-col gap-[18px] bg-primary/5 rounded-[20px] px-[10px] py-[20px] h-full">
      {followups?.length > 0 ? (
        followups.map((followup, idx) => (
          <div key={`${followup._id || idx}`}>
            <div className="flex flex-row justify-between items-center px-[10px]">
              <div className="flex flex-col gap-[10px]">
                <div className="flex flex-row items-center gap-[10px]">
                  <span className="flex items-center justify-center h-[32px] w-[32px] bg-[#F2F3F7] rounded-[10px]">
                    <IoIosCall className="h-[14px] w-[14px]" />
                  </span>
                  <h1>
                    {followup?.count} - {followup?.description}
                  </h1>
                </div>
                <div className="flex flex-row items-center gap-[10px]">
                  <GoClock className="h-[14px] w-[14px]" />
                  <h1>
                    {formatDate(followup?.reminderDate)} - {followup?.time} -{" "}
                    {followup?.user?.firstName}
                  </h1>
                </div>
              </div>
              <div>
                <Button className="bg-primary text-white !cursor-default">
                  Schedule
                </Button>
              </div>
            </div>
            <DashLine />
          </div>
        ))
      ) : (
        <div className="flex pt-[60px] justify-center h-full  text-text-secondary font-medium">
          No records found.
        </div>
      )}
    </div>
    <div></div>
  </div>
);

export default FollowupsCard;
