// src/components/ui/PageHeader.jsx
import { CiSearch } from "react-icons/ci";
import BackButton from "../ui/BackButton";
import BranchSelector from "../ui/BranchSelector";
import Button from "../ui/Button";

const AdminSettingHeader = ({
  title,
  searchQuery,
  onSearchChange,
  selectedBranch,
  setSelectedBranch,
  onAddClick,
  className = "",
  noSearch = false,
}) => {
  return (
    <div
      className={`flex w-full flex-col gap-8 rounded-[20px] p-6 bg-white border border-border-color ${className}`}
    >
      {/* Top Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left: Back + Title + Search */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 w-full lg:w-auto">
          <div className="flex items-center gap-6">
            <BackButton />
            <h1 className="text-3xl font-bold font-outfit text-text-primary leading-tight">
              {title}
            </h1>
          </div>

          {/* Search */}
          {!noSearch && (
            <div className="w-full sm:w-80 lg:w-72">
              <div className="flex items-center w-full border border-border-color rounded-xl px-4 py-3 bg-gray-50/50 hover:bg-gray-50 transition-all duration-200">
                <CiSearch className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <input
                  className="ml-3 w-full bg-transparent border-none outline-none text-gray-900 placeholder-gray-500 text-sm font-medium"
                  type="text"
                  placeholder={`Search ${title}...`}
                  value={searchQuery}
                  onChange={onSearchChange}
                />
              </div>
            </div>
          )}
        </div>

        {/* Right: Branch + Add Button */}
        <div className="flex items-center gap-4 flex-wrap">
          <BranchSelector
            className="!w-[220px] !min-w-[200px]"
            setSelectedBranch={setSelectedBranch}
            selectedBranch={selectedBranch}
          />
          <Button
            onClick={onAddClick}
            className="bg-primary text-white hover:bg-primary/90 px-6 py-2.5 font-medium shadow-sm hover:shadow-md transition-all duration-200"
          >
            Add {title}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AdminSettingHeader;
