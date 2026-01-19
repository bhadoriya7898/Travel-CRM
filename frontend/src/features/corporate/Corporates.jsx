import { useState } from "react";
import { TablePagination } from "../../components/majorComponent/Pagination";
import usePagination from "../../hooks/usePagination";
import { useCorporateList } from "./hooks/useCorporateList";
import CorporateHeader from "./components/CorporateHeader";
import CorporateTable from "./components/CorporateTable";

const Corporates = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBranch, setSelectedBranch] = useState();

  const { filteredCorporates } = useCorporateList(searchTerm, selectedBranch);

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredCorporates,
    10
  );

  return (
    <>
      <div className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
        <CorporateHeader
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />

        <div>
          <CorporateTable rows={currentData} />
        </div>
      </div>

      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={filteredCorporates?.length}
      />
    </>
  );
};

export default Corporates;
