import { useForm } from "react-hook-form";
import { TablePagination } from "../../components/majorComponent/Pagination";
import usePagination from "../../hooks/usePagination";
import { useNotesReport } from "./hooks/useNotesReport";
import NotesHeader from "./components/notes/NotesHeader";
import NotesFilters from "./components/notes/NotesFilters";
import NotesTable from "./components/notes/NotesTable";

const NotesReport = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const {
    filteredBranches,
    selectedBranch,
    setSelectedBranch,
    fetchNotesReport,
  } = useNotesReport();

  const tbColumns = [
    { key: "queryId", label: "ID" },
    { key: "client", label: "Client" },
    { key: "source", label: "Source" },
    { key: "notes", label: "Notes" },
    { key: "destination", label: "Destination" },
    { key: "pax", label: "Pax" },
    { key: "status", label: "Status" },
    { key: "assignedTo", label: "Assigned To" },
  ];

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredBranches,
    10
  );

  const onFormSubmit = async (data) => {
    await fetchNotesReport({
      fromDate: data.fromDate,
      toDate: data.toDate,
    });
  };

  return (
    <>
      <section className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
        <NotesHeader
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />

        <NotesFilters
          register={register}
          handleSubmit={handleSubmit}
          reset={reset}
          isSubmitting={isSubmitting}
          onSubmit={onFormSubmit}
          tbColumns={tbColumns}
          currentData={currentData}
          fetchNotesReport={fetchNotesReport}
        />

        <NotesTable rows={currentData} columns={tbColumns} />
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

export default NotesReport;
