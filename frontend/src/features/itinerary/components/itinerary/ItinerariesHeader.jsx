import { CiSearch } from "react-icons/ci";
import BranchSelector from "../../../../components/ui/BranchSelector";
import Button from "../../../../components/ui/Button";

const ItinerariesHeader = ({
  searchTerm,
  setSearchTerm,
  selectedBranch,
  setSelectedBranch,
  onCreate,
}) => (
  <div className="w-full flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

    {/* Title */}
    <h1 className="text-text-primary font-medium font-outfit text-2xl sm:text-3xl">
      Itineraries
    </h1>

    {/* Search */}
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

    {/* Right Controls */}
    <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
      <BranchSelector
        className="w-full sm:w-[200px]"
        setSelectedBranch={setSelectedBranch}
        selectedBranch={selectedBranch}
      />
      <Button
        onClick={onCreate}
        className="bg-primary text-white w-full sm:w-auto"
      >
        Create Itinerary
      </Button>
    </div>
  </div>
);

export default ItinerariesHeader;
