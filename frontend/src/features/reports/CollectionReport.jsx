import { useEffect } from "react";
import { useForm } from "react-hook-form";
import usePagination from "../../hooks/usePagination";
import { TablePagination } from "../../components/majorComponent/Pagination";
import { useCollectionReport } from "./hooks/useCollectionReport";
import CollectionHeader from "./components/collection/CollectionHeader";
import CollectionFilters from "./components/collection/CollectionFilters";
import CollectionSummaryCards from "./components/collection/CollectionSummaryCards";
import CollectionTable from "./components/collection/CollectionTable";

const CollectionReport = () => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { isSubmitting },
  } = useForm();

  const keyword = watch("Keyword") || "";

  const {
    collectionReport,
    selectedBranch,
    setSelectedBranch,
    filteredBranches,
    setFilteredBranches,
    summaryColumns,
    fetchCollectionReport,
  } = useCollectionReport();

  const tbColumns = [
    { key: "queryId", label: "Query ID" },
    { key: "paymentId", label: "Payment ID" },
    { key: "transactionId", label: "Transaction ID" },
    { key: "client", label: "Client" },
    { key: "type", label: "Type" },
    { key: "amount", label: "Amount" },
    { key: "paymentDate", label: "Payment Date" },
    { key: "status", label: "Status" },
  ];

  useEffect(() => {
    let tempFiltered = collectionReport;

    if (keyword.trim() !== "") {
      const key = keyword.trim().toLowerCase();
      tempFiltered = tempFiltered.filter((item) => {
        return (
          (item.client && item.client.toLowerCase().includes(key)) ||
          (item.queryId && item.queryId.toString().includes(key)) ||
          (item.paymentId && item.paymentId.toLowerCase().includes(key)) ||
          (item.transactionId &&
            item.transactionId.toLowerCase().includes(key)) ||
          (item.status && item.status.toLowerCase().includes(key)) ||
          (item.type && item.type.toLowerCase().includes(key))
        );
      });
    }

    setFilteredBranches(tempFiltered);
  }, [collectionReport, keyword, setFilteredBranches]);

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredBranches,
    10
  );

  const onFormSubmit = async (data) => {
    await fetchCollectionReport({
      fromDate: data.fromDate,
      toDate: data.toDate,
    });
  };

  return (
    <>
      <section className="flex w-full flex-col gap-[35px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
        <CollectionHeader
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />

        <CollectionFilters
          register={register}
          handleSubmit={handleSubmit}
          reset={reset}
          isSubmitting={isSubmitting}
          tbColumns={tbColumns}
          currentData={currentData}
          summaryColumns={summaryColumns}
          onSubmit={onFormSubmit}
        />

        <CollectionSummaryCards summaryColumns={summaryColumns} />

        <CollectionTable rows={currentData} columns={tbColumns} />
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

export default CollectionReport;
