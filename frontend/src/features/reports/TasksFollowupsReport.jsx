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
      <div className="w-full flex flex-col gap-6">
        <section className="w-full min-w-0 flex flex-col gap-6 rounded-2xl border border-border-color bg-white p-4 sm:p-6">          <TasksFollowupsHeader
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

      </div>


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
