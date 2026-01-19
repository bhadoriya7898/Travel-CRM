import Button from "../../../../components/ui/Button";
import InputBox from "../../../../components/ui/InputBox";
import { FiSearch } from "react-icons/fi";
import ExportToExcel from "../../../../components/majorComponent/ExportToExcel";

const NotesFilters = ({
  register,
  handleSubmit,
  reset,
  isSubmitting,
  onSubmit,
  tbColumns,
  currentData,
  fetchNotesReport,
}) => (
  <form
    onSubmit={handleSubmit(onSubmit)}
    className="flex flex-row flex-wrap gap-[10px]"
  >
    <InputBox
      id="fromDate"
      type="date"
      label={"From Date"}
      placeholder="DD-MM-YYYY"
      register={register}
      className="!w-[200px]"
    />
    <InputBox
      id="toDate"
      type="date"
      label={"To Date"}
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
        fetchNotesReport({});
      }}
    >
      Reset
    </Button>

    <ExportToExcel
      data={currentData}
      columns={tbColumns}
      fileName="Notes_Report"
      buttonText="Export"
      disabled={currentData.length === 0}
    />
  </form>
);

export default NotesFilters;
