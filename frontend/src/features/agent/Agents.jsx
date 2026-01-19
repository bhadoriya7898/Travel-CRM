import { useState } from "react";
import { TablePagination } from "../../components/majorComponent/Pagination";
import usePagination from "../../hooks/usePagination";
import AgentsHeader from "./components/AgentsHeader";
import AgentsTable from "./components/AgentsTable";
import { useAgentsData } from "./hooks/useAgentsData";

const Agents = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBranch, setSelectedBranch] = useState();

  const { filteredAgents } = useAgentsData(searchTerm, selectedBranch);

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredAgents,
    10
  );

  return (
    <>
      <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
        <AgentsHeader
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />

        <div>
          <AgentsTable rows={currentData} />
        </div>
      </div>

      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={filteredAgents?.length}
      />
    </>
  );
};

export default Agents;
