// features/itineraries/InsertItineraries.jsx
import { AddItinerary } from "../../components/subComponents/ItinerariesComponents";
import InsertItinerariesHeader from "./components/insertItineraries/InsertItinerariesHeader";
import InsertItinerariesTable from "./components/insertItineraries/InsertItinerariesTable";
import { useInsertItineraries } from "./hooks/useInsertItineraries";

const InsertItineraries = () => {
  const {
    queryId,
    searchTerm,
    setSearchTerm,
    selectedBranch,
    setSelectedBranch,
    filteredBranches,
    addItineraries,
    setAddItineraries,
    tbColumns,
    fetchItinerariesDetails,
    handleInsertItinerary,
    handleDuplicate,
    daysFromDate,
    formatDate,
    navigate,
  } = useInsertItineraries();

  return (
    <section className="flex w-full flex-col gap-[35px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
      <InsertItinerariesHeader
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedBranch={selectedBranch}
        setSelectedBranch={setSelectedBranch}
        onCreate={() => setAddItineraries(true)}
      />

      <InsertItinerariesTable
        rows={filteredBranches}
        columns={tbColumns}
        queryId={queryId}
        navigate={navigate}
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
  );
};

export default InsertItineraries;
