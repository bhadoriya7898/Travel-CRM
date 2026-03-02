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
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 w-full min-w-0">

    {/* Title */}
    <h1 className="text-text-primary font-medium font-outfit text-xl sm:text-2xl lg:text-3xl">
      Queries ID: {queryCount}
    </h1>

    {/* Action Buttons */}
    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">

      <Button
        onClick={() => onWhatsapp(queryId)}
        className="w-full sm:w-auto flex items-center justify-center gap-2"
      >
        <IoLogoWhatsapp />
        Whatsapp
      </Button>

      <Button
        onClick={() => onEmail(queryId)}
        className="w-full sm:w-auto flex items-center justify-center gap-2"
      >
        <IoIosMail />
        Email
      </Button>

      <Button
        onClick={onOpenTask}
        className="w-full sm:w-auto flex items-center justify-center gap-2"
      >
        <CgNotes />
        Task
      </Button>

      <Button
        onClick={onEdit}
        className="w-full sm:w-auto flex items-center justify-center gap-2"
      >
        <MdOutlineEdit />
        Edit
      </Button>

    </div>
  </div>
);

export default QueryDetailsHeader;