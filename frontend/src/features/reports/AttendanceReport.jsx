import { useForm } from "react-hook-form";
import AttendanceHeader from "./components/attendance/AttendanceHeader";
import AttendanceFilters from "./components/attendance/AttendanceFilters";
import AttendanceTable from "./components/attendance/AttendanceTable";
import { useAttendanceReport } from "./hooks/useAttendanceReport";
import usePagination from "../../hooks/usePagination";
import { TablePagination } from "../../components/majorComponent/Pagination";

const AttendanceReport = () => {
  const {
    register,
    control,
    setValue,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const {
    filteredBranches,
    selectedBranch,
    setSelectedBranch,
    fetchAttendanceReport,
  } = useAttendanceReport();

  const tbColumns = [
    { key: "sr", label: "Sr." },
    { key: "name", label: "Name" },
    { key: "firstLoginTime", label: "First Login Time" },
    { key: "sessions", label: "Sessions" },
    { key: "lastUpdate", label: "Last Update" },
    { key: "type", label: "Type" },
    { key: "workingHours", label: "Working Hours" },
  ];

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredBranches,
    10
  );

  const onFormSubmit = async (data) => {
    await fetchAttendanceReport(data.attendance);
  };

  return (
    <>
      <section className="flex w-full flex-col  gap-[35px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
        <AttendanceHeader
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />

        <AttendanceFilters
          control={control}
          register={register}
          setValue={setValue}
          isSubmitting={isSubmitting}
          reset={reset}
          onSubmit={handleSubmit(onFormSubmit)}
          tbColumns={tbColumns}
          currentData={currentData}
        />

        <AttendanceTable rows={currentData} columns={tbColumns} />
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

export default AttendanceReport;
