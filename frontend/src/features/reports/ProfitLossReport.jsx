import { useForm } from "react-hook-form";
import { TablePagination } from "../../components/majorComponent/Pagination";
import usePagination from "../../hooks/usePagination";
import { useProfitLossReport } from "./hooks/useProfitLossReport";
import ProfitLossHeader from "./components/profitLoss/ProfitLossHeader";
import ProfitLossFilters from "./components/profitLoss/ProfitLossFilters";
import ProfitLossSummaryCards from "./components/profitLoss/ProfitLossSummaryCards";
import ProfitLossTable from "./components/profitLoss/ProfitLossTable";

const ProfitLossReport = () => {
  const {
    register,
    control,
    setValue,
    watch,
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const keyword = watch("Keyword") || "";
  const destination = watch("destination") || "";

  const {
    selectedBranch,
    setSelectedBranch,
    filteredBranches,
    dataColumns,
    destinationOptions,
    fetchProfitAndLossDetails,
  } = useProfitLossReport(keyword, destination);

  const tbColumns = [
    { key: "count", label: "Query ID" },
    { key: "client", label: "Client" },
    { key: "source", label: "Source" },
    { key: "package", label: "Package" },
    { key: "destination", label: "Destination" },
    { key: "pax", label: "Pax" },
    { key: "buying", label: "Buying" },
    { key: "selling", label: "Selling" },
    { key: "profit", label: "Profit" },
  ];

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredBranches,
    10
  );

  const onSubmit = async (data) => {
    await fetchProfitAndLossDetails(data.fromDate, data.toDate);
  };

  return (
    <>
      <section className="flex w-full flex-col gap-[35px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
        <ProfitLossHeader
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />

        <ProfitLossFilters
          register={register}
          control={control}
          setValue={setValue}
          handleSubmit={handleSubmit}
          reset={reset}
          isSubmitting={isSubmitting}
          onSubmit={onSubmit}
          destinationOptions={destinationOptions}
          filteredBranches={filteredBranches}
          tbColumns={tbColumns}
          dataColumns={dataColumns}
          fetchProfitAndLossDetails={fetchProfitAndLossDetails}
        />

        <ProfitLossSummaryCards dataColumns={dataColumns} />

        <ProfitLossTable rows={currentData} columns={tbColumns} />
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

export default ProfitLossReport;
