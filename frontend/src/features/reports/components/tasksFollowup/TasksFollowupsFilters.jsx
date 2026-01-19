import Button from "../../../../components/ui/Button";
import InputBox from "../../../../components/ui/InputBox";
import { FiSearch } from "react-icons/fi";
import ExportToExcel from "../../../../components/majorComponent/ExportToExcel";

const TasksFollowupsFilters = ({
  register,
  handleSubmit,
  reset,
  isSubmitting,
  onSubmit,
  tableColumns,
  currentData,
  summaryForExcel,
  fetchFollowupReport,
}) => (
  <form
    onSubmit={handleSubmit(onSubmit)}
    className="flex flex-row flex-wrap gap-[10px]"
  >
    <InputBox
      id="fromDate"
      type="date"
      label="From Date"
      placeholder="DD-MM-YYYY"
      register={register}
      className="!w-[200px]"
    />
    <InputBox
      id="toDate"
      type="date"
      label="To Date"
      placeholder="DD-MM-YYYY"
      register={register}
      className="!w-[200px]"
    />

    <Button loading={isSubmitting} type="submit">
      <FiSearch />
    </Button>

    <Button
      type="button"
      onClick={() => {
        reset();
        fetchFollowupReport();
      }}
    >
      Reset
    </Button>

    <ExportToExcel
      data={currentData}
      columns={tableColumns}
      fileName="Tasks_Followups_Report"
      summaryData={summaryForExcel}
      summaryTitle="Followup Stats"
      buttonText="Export"
      disabled={!currentData.length}
    />
  </form>
);

export default TasksFollowupsFilters;
