import { TablePagination } from "../../components/majorComponent/Pagination";
import { AddItinerary } from "../../components/subComponents/ItinerariesComponents";
import ItinerariesHeader from "./components/itinerary/ItinerariesHeader";
import ItinerariesTable from "./components/itinerary/ItinerariesTable";
import { useItineraries } from "./hooks/useItineraries";

const Itineraries = () => {
  const {
    navigate,
    queryId,
    searchTerm,
    setSearchTerm,
    selectedBranch,
    setSelectedBranch,
    addItineraries,
    setAddItineraries,
    tbColumns,
    currentData,
    filteredBranches,
    currentPage,
    totalPages,
    goToPage,
    fetchItinerariesDetails,
    handleInsertItinerary,
    handleDuplicate,
    daysFromDate,
    formatDate,
  } = useItineraries();

  return (
    <>
      <section className="flex w-full flex-col gap-[35px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
        <ItinerariesHeader
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          onCreate={() => setAddItineraries(true)}
        />

        <ItinerariesTable
          rows={currentData}
          columns={tbColumns}
          navigate={navigate}
          queryId={queryId}
          handleInsertItinerary={handleInsertItinerary}
          handleDuplicate={handleDuplicate}
          daysFromDate={daysFromDate}
          formatDate={formatDate}
        />

        {addItineraries && (
          <AddItinerary
            onChange={() => setAddItineraries(false)}
            branch={selectedBranch}
            reFetchData={fetchItinerariesDetails}
          />
        )}
      </section>

      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={filteredBranches?.length}
      />
    </>
  );
};

export default Itineraries;
