import BranchSelector from "../../../../components/ui/BranchSelector";

const ProfitLossHeader = ({ selectedBranch, setSelectedBranch }) => (
  <div className="flex flex-row justify-between w-full flex-wrap gap-[20px]">
    <h1 className="text-text-primary font-medium font-outfit text-[32px]">
      Profit / Loss Report
    </h1>
    <span className="flex flex-row gap-[20px]">
      <BranchSelector
        className="!w-[200px]"
        setSelectedBranch={setSelectedBranch}
        selectedBranch={selectedBranch}
      />
    </span>
  </div>
);

export default ProfitLossHeader;
