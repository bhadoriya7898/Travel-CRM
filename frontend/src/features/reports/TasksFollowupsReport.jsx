import { useForm } from "react-hook-form";
import { TablePagination } from "../../components/majorComponent/Pagination";
import usePagination from "../../hooks/usePagination";
import { useTasksFollowupsReport } from "./hooks/useTasksFollowupsReport";
import TasksFollowupsHeader from "./components/tasksFollowup/TasksFollowupsHeader";
import TasksFollowupsFilters from "./components/tasksFollowup/TasksFollowupsFilters";
import TasksFollowupsStats from "./components/tasksFollowup/TasksFollowupsStats";
import TasksFollowupsTable from "./components/tasksFollowup/TasksFollowupsTable";

const TasksFollowupsReport = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const {
    selectedBranch,
    setSelectedBranch,
    fetchFollowupReport,
    rows,
    stats,
    summaryForExcel,
  } = useTasksFollowupsReport();

  const tableColumns = [
    { key: "client", label: "Client" },
    { key: "queryId", label: "Query ID" },
    { key: "details", label: "Details" },
    { key: "reminder", label: "Reminder" },
    { key: "status", label: "Status" },
    { key: "assigned", label: "Assigned" },
  ];

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    rows,
    10
  );

  const onFormSubmit = async (data) => {
    await fetchFollowupReport({
      fromDate: data.fromDate,
      toDate: data.toDate,
    });
  };

  return (
    <>
      <section className="flex w-full flex-col gap-[35px] rounded-[20px] border border-border-color p-[20px] bg-white">
        <TasksFollowupsHeader
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />

        <TasksFollowupsFilters
          register={register}
          handleSubmit={handleSubmit}
          reset={reset}
          isSubmitting={isSubmitting}
          onSubmit={onFormSubmit}
          tableColumns={tableColumns}
          currentData={currentData}
          summaryForExcel={summaryForExcel}
          fetchFollowupReport={fetchFollowupReport}
        />

        <TasksFollowupsStats stats={stats} />

        <TasksFollowupsTable rows={currentData} columns={tableColumns} />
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

export default TasksFollowupsReport;
