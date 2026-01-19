// features/queries/components/QueryStatusBar.jsx
import { queryStatusItems } from "../../../../utils/Query.utils";
import { VscCircleFilled } from "react-icons/vsc";
import { TbArrowRightCircle } from "react-icons/tb";

const QueryStatusBar = ({ queryStatus, onUpdateStatus }) => (
  <div className="flex flex-col gap-[15px]">
    <div className="flex flex-row flex-wrap gap-[10px]">
      {queryStatusItems.map((item) => (
        <div key={item.status} className="inline-flex items-center">
          <span
            onClick={() => {
              if (
                !(queryStatus === "confirmed" && item.status !== "cancelled")
              ) {
                onUpdateStatus(item.status);
              }
            }}
            className={`px-[13px] py-[8px] rounded-[10px] font-medium text-[14px] inline-flex
  ${
    item.status === queryStatus
      ? "bg-primary text-white"
      : "bg-secondery text-primary"
  }
  ${
    queryStatus === "confirmed" && item.status !== "cancelled"
      ? "opacity-50 cursor-not-allowed"
      : "cursor-pointer"
  }`}
          >
            <h1 className="inline-flex">{item.label}</h1>
          </span>
          {item.status !== "invalid" && (
            <span
              className={`flex items-center ${
                item.status === queryStatus ? "text-primary" : "text-[#ADADAD]"
              }`}
            >
              <TbArrowRightCircle size={30} />
              <VscCircleFilled size={20} />
            </span>
          )}
        </div>
      ))}
    </div>
  </div>
);

export default QueryStatusBar;
