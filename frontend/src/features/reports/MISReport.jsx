import { useForm } from "react-hook-form";
import usePagination from "../../hooks/usePagination";
import { TablePagination } from "../../components/majorComponent/Pagination";
import { useMISReport } from "./hooks/useMISReport";
import MISHeader from "./components/mis/MISHeader";
import MISFilters from "./components/mis/MISFilters";
import MISTable from "./components/mis/MISTable";

const MISReport = () => {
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
    fetchMisReport,
    filterByBranch,
  } = useMISReport();

  const tbColumns = [
    { key: "sr", label: "Sr." },
    { key: "bookedBy", label: "Booked By" },
    { key: "email", label: "Email" },
    { key: "mobile", label: "Mobile" },
    { key: "bookingDate", label: "Booking Date" },
    { key: "client", label: "Client" },
    { key: "destination", label: "Destination" },
    { key: "numberOfPax", label: "No. of Pax" },
    { key: "sellingCost", label: "Selling Cost" },
    { key: "flightCost", label: "Flight Cost" },
    { key: "hotelCost", label: "Hotel Cost" },
    { key: "activityCost", label: "Activity Cost" },
    { key: "visaCost", label: "Visa Cost" },
    { key: "transportCost", label: "Transport Cost" },
    { key: "buyingCost", label: "Buying Cost" },
    { key: "grossProfit", label: "Gross Profit" },
    { key: "totalTax", label: "Tax" },
    { key: "totalDiscount", label: "Discount" },
  ];

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredBranches,
    10
  );

  const onFormSubmit = async (data) => {
    await fetchMisReport({
      fromDate: data.fromDate,
      toDate: data.toDate,
    });
  };

  return (
    <>
      <section className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
        <MISHeader
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          filterByBranch={filterByBranch}
        />

        <MISFilters
          register={register}
          handleSubmit={handleSubmit}
          reset={reset}
          isSubmitting={isSubmitting}
          onSubmit={onFormSubmit}
          tbColumns={tbColumns}
          currentData={currentData}
          fetchMisReport={fetchMisReport}
        />

        <MISTable rows={currentData} columns={tbColumns} />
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

export default MISReport;
