import { FiSearch } from "react-icons/fi";
import Selector from "../../../../components/ui/Selector";
import Button from "../../../../components/ui/Button";
import ExportToExcel from "../../../../components/majorComponent/ExportToExcel";

const AttendanceFilters = ({
  control,
  register,
  setValue,
  isSubmitting,
  reset,
  onSubmit,
  tbColumns,
  currentData,
}) => (
  <form onSubmit={onSubmit} className="flex flex-row flex-wrap gap-[10px]">
    <Selector
      control={control}
      id="attendance"
      label=""
      register={register}
      setValue={setValue}
      options={[
        { label: "Today's Attendance", value: "today" },
        { label: "Last 7 Days Attendance", value: "last7Days" },
        { label: "This Month Attendance", value: "thisMonth" },
        { label: "Last Month Attendance", value: "lastMonth" },
      ]}
      className=""
      required
    />

    <Button loading={isSubmitting} type="submit">
      <FiSearch />
    </Button>
    <Button type="button" onClick={() => reset()}>
      Reset
    </Button>
    <ExportToExcel
      data={currentData}
      columns={tbColumns}
      fileName="Attendance_Report"
      buttonText="Export"
      disabled={currentData.length === 0}
    />
  </form>
);

export default AttendanceFilters;
