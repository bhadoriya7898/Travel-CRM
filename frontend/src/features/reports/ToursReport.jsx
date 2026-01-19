import { useForm } from "react-hook-form";
import { TablePagination } from "../../components/majorComponent/Pagination";
import usePagination from "../../hooks/usePagination";
import { useToursReport } from "./hooks/useToursReport";
import ToursHeader from "./components/tours/ToursHeader";
import ToursFilters from "./components/tours/ToursFilters";
import ToursStats from "./components/tours/ToursStats";
import ToursTable from "./components/tours/ToursTable";

const ToursReport = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const { selectedBranch, setSelectedBranch, fetchToursReport, stats, rows } =
    useToursReport();

  const tbColumns = [
    { key: "queryId", label: "Query ID" },
    { key: "package", label: "Package" },
    { key: "client", label: "Client" },
    { key: "status", label: "Status" },
    { key: "assignTo", label: "Assigned" },
  ];

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    rows,
    10
  );

  const onFormSubmit = async (data) => {
    await fetchToursReport({
      fromDate: data.fromDate,
      toDate: data.toDate,
    });
  };

  return (
    <>
      <section className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
        <ToursHeader
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />

        <ToursFilters
          register={register}
          handleSubmit={handleSubmit}
          reset={reset}
          isSubmitting={isSubmitting}
          onSubmit={onFormSubmit}
          tbColumns={tbColumns}
          currentData={currentData}
          fetchToursReport={fetchToursReport}
        />

        <ToursStats stats={stats} />

        <ToursTable rows={currentData} columns={tbColumns} />
      </section>

      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={rows.length}
      />
    </>
  );
};

export default ToursReport;
