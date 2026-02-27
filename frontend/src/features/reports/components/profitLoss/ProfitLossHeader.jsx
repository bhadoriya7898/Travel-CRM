// src/pages/Reports/components/ProfitLossHeader.jsx

import BranchSelector from "../../../../components/ui/BranchSelector";

const ProfitLossHeader = ({ selectedBranch, setSelectedBranch }) => (
  <div className="w-full flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

    {/* Title */}
    <h1 className="text-text-primary font-medium font-outfit text-2xl sm:text-3xl">
      Profit / Loss Report
    </h1>

    {/* Branch Selector */}
    <div className="w-full sm:w-[220px]">
      <BranchSelector
        className="w-full"
        setSelectedBranch={setSelectedBranch}
        selectedBranch={selectedBranch}
      />
    </div>

  </div>
);

export default ProfitLossHeader;