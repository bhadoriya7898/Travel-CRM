// features/queries/components/QueryDetailsHeader.jsx
import Button from "../../../../components/ui/Button";
import { IoLogoWhatsapp } from "react-icons/io";
import { IoIosMail } from "react-icons/io";
import { CgNotes } from "react-icons/cg";
import { MdOutlineEdit } from "react-icons/md";

const QueryDetailsHeader = ({
  queryCount,
  queryId,
  onWhatsapp,
  onEmail,
  onOpenTask,
  onEdit,
}) => (
  <div className="flex flex-row justify-between w-full flex-wrap gap-[20px]">
    <h1 className="text-text-primary font-medium font-outfit text-[32px]">
      Queries ID: {queryCount}
    </h1>

    <span className="flex flex-row gap-[20px] flex-wrap">
      <Button onClick={() => onWhatsapp(queryId)}>
        <IoLogoWhatsapp />
        Whatsapp
      </Button>
      <Button onClick={() => onEmail(queryId)}>
        <IoIosMail />
        Email
      </Button>
      <Button onClick={onOpenTask}>
        <CgNotes />
        Task
      </Button>
      <Button onClick={onEdit}>
        <MdOutlineEdit />
        Edit
      </Button>
    </span>
  </div>
);

export default QueryDetailsHeader;
