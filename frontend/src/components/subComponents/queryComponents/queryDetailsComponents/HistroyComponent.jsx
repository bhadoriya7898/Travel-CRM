import Button from "../../../ui/Button";
import { BiSolidPlaneAlt } from "react-icons/bi";
import { MdOutlineModeEdit } from "react-icons/md";
import TableLayout from "../../../../layout/TableLayout";

const HistroySection = () => {
  const tbColumns = [
    { key: "Type", label: "Type" },
    { key: "Discription", label: "Discription" },
    { key: "By", label: "By" },
    { key: "Dob", label: "Date of Birth" },
  ];

  return (
    <div className="w-full flex flex-col gap-[20px] min-w-0">
      <h1 className="font-outfit font-bold text-[20px]">Histroy</h1>

      <div className="flex flex-col flex-wrap justify-between w-full gap-[20px] min-w-0">
        <TableLayout columns={tbColumns} className="w-full"></TableLayout>
      </div>
    </div>
  );
};

export default HistroySection;
