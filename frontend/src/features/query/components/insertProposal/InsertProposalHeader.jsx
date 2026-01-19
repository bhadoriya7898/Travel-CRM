// features/queries/components/InsertProposalHeader.jsx
import { CiSearch } from "react-icons/ci";
import Button from "../../../../components/ui/Button";

const InsertProposalHeader = ({ searchTerm, setSearchTerm, onBack }) => (
  <div className="flex flex-row justify-between w-full flex-wrap gap-[20px]">
    <h1 className="text-text-primary font-medium font-outfit text-[32px]">
      Itineraries
    </h1>

    <span className="w-[296px] h-[40px] md:flex items-center flex-row border-1 border-border-color rounded-[10px]">
      <span className="pr-[11px]">
        <CiSearch className="size-[24px]" />
      </span>
      <input
        className="h-full w-full decoration-0 border-none outline-none"
        type="text"
        placeholder="Search By Name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </span>

    <span className="flex flex-row gap-[20px]">
      <Button onClick={onBack} className="bg-primary text-white">
        Back To Query
      </Button>
    </span>
  </div>
);

export default InsertProposalHeader;
