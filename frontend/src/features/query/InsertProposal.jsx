// features/queries/InsertProposal.jsx
import InsertProposalHeader from "./components/insertProposal/InsertProposalHeader";
import InsertProposalTable from "./components/insertProposal/InsertProposalTable";
import { useInsertProposal } from "./hooks/useInsertProposal";

const InsertProposal = () => {
  const {
    navigate,
    queryId,
    searchTerm,
    setSearchTerm,
    filteredItineraries,
    tbColumns,
    handleInsertItinerary,
    daysFromDate,
    formatDate,
  } = useInsertProposal();

  return (
    <section className="flex w-full flex-col gap-[35px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
      <InsertProposalHeader
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onBack={() => navigate(-1)}
      />

      <InsertProposalTable
        itineraries={filteredItineraries}
        columns={tbColumns}
        navigate={navigate}
        queryId={queryId}
        handleInsertItinerary={handleInsertItinerary}
        daysFromDate={daysFromDate}
        formatDate={formatDate}
      />
    </section>
  );
};

export default InsertProposal;
