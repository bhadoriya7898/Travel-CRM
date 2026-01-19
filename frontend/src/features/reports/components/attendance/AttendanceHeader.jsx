import BranchSelector from "../../../../components/ui/BranchSelector";

const AttendanceHeader = ({ selectedBranch, setSelectedBranch }) => (
  <div className="flex flex-row justify-between w-full flex-wrap gap-[20px]">
    <h1 className="text-text-primary font-medium font-outfit text-[32px]">
      Attendance Report
    </h1>

    <span className="flex flex-row gap-[20px]">
      <BranchSelector
        className="!w-[200px]"
        setSelectedBranch={setSelectedBranch}
        selectedBranch={selectedBranch}
        filterByBranch={() => {}}
      />
    </span>
  </div>
);

export default AttendanceHeader;
