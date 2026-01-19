import { useState } from "react";
import { TablePagination } from "../../components/majorComponent/Pagination";
import usePagination from "../../hooks/usePagination";
import ClientsHeader from "./components/ClientsHeader";
import ClientsTable from "./components/ClientsTable";
import { useClientsData } from "./hooks/useClientsData";

const Clients = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBranch, setSelectedBranch] = useState();

  const { filteredClients } = useClientsData(searchTerm, selectedBranch);

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredClients,
    10
  );

  return (
    <>
      <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
        <ClientsHeader
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />

        <div>
          <ClientsTable rows={currentData} />
        </div>
      </div>

      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={filteredClients?.length}
      />
    </>
  );
};

export default Clients;
