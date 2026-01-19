import BranchSelector from "../../../../components/ui/BranchSelector";

const TasksFollowupsHeader = ({ selectedBranch, setSelectedBranch }) => (
  <div className="flex flex-row justify-between w-full flex-wrap gap-[20px]">
    <h1 className="text-text-primary font-medium font-outfit text-[32px]">
      Task&apos;s / Followup&apos;s Report
    </h1>

    <div className="flex flex-row gap-[20px]">
      <BranchSelector
        className="!w-[200px]"
        setSelectedBranch={setSelectedBranch}
        selectedBranch={selectedBranch}
      />
    </div>
  </div>
);

export default TasksFollowupsHeader;
