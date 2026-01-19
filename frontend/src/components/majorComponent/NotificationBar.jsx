import { FcSettings } from "react-icons/fc";
import { HiMiniArrowUturnLeft } from "react-icons/hi2";
import { RiCheckDoubleFill } from "react-icons/ri";
import Button from "../ui/Button";

const NotificationBar = ({ onClose }) => {
  return (
    <div className="flex justify-end h-full w-full backdrop-blur-[8px] absolute overflow-hidden  z-99">
      {/* Main Notification  */}
      <div className="h-full bg-white w-full md:w-[420px] rounded-tl-[20px] rounded-bl-[20px] ">
        {/* first div Title and Button */}
        <div className="flex flex-row justify-between items-center min-h-[64px] p-2">
          <span className="flex flex-row items-center gap-[10px]">
            <Button onClick={onClose}>
              <HiMiniArrowUturnLeft />
            </Button>
            <h1 className="text-text-primary font-outfit font-bold">
              Notifications
            </h1>
          </span>
          <span className="flex flex-row gap-4 ">
            <RiCheckDoubleFill color="green" />
            <FcSettings />
          </span>
        </div>

        {/* Second Div All Archiv Unread */}
        <div className="bg-accent flex flex-row items-center p-2 gap-2">
          <Button className="bg-white text-center w-1/3 ">All</Button>
          <Button className="text-center w-1/3 bg-transparent ">Unread</Button>
          <Button className=" text-center w-1/3 bg-transparent">
            Archived
          </Button>
        </div>

        {/* Notifcations  display div */}
        <div></div>

        {/* button at end div */}
        <div className="flex p-2">
          <Button className="bg-primary text-white w-full">View All</Button>
        </div>
      </div>
    </div>
  );
};

export default NotificationBar;
