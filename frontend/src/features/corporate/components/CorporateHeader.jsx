// src/pages/Corporate/components/CorporateHeader.jsx

import { CiSearch } from "react-icons/ci";
import BranchSelector from "../../../components/ui/BranchSelector";

const CorporateHeader = ({
  searchTerm,
  setSearchTerm,
  selectedBranch,
  setSelectedBranch,
}) => {
  return (
    <div className="w-full flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

      {/* Title */}
      <h1 className="text-text-primary font-medium font-outfit text-2xl sm:text-3xl">
        Corporate
      </h1>

      {/* Search Box */}
      <div className="w-full sm:w-[300px] lg:w-[350px] flex items-center border border-border-color rounded-lg px-3 py-2 bg-white">
        <CiSearch className="size-5 text-text-secondary shrink-0" />
        <input
          className="ml-2 w-full bg-transparent outline-none text-sm sm:text-base"
          type="text"
          placeholder="Search By Name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Branch Selector */}
      <div className="w-full sm:w-[200px]">
        <BranchSelector
          className="w-full"
          setSelectedBranch={setSelectedBranch}
          selectedBranch={selectedBranch}
        />
      </div>

    </div>
  );
};

export default CorporateHeader;