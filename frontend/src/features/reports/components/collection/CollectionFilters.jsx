import Button from "../../../../components/ui/Button";
import InputBox from "../../../../components/ui/InputBox";
import { FiSearch } from "react-icons/fi";
import ExportToExcel from "../../../../components/majorComponent/ExportToExcel";

const CollectionFilters = ({
  register,
  handleSubmit,
  reset,
  isSubmitting,
  tbColumns,
  currentData,
  summaryColumns,
  onSubmit,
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
    <InputBox
      id="Keyword"
      type="text"
      label={"Keyword"}
      placeholder="Keyword"
      register={register}
      className="!w-[200px]"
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
      summaryData={summaryColumns.map((col) => ({
        label: col.label,
        count: col.count,
      }))}
      summaryTitle="Report Summary"
      fileName="Collection_Report"
      buttonText="Export"
      disabled={currentData.length === 0}
    />
  </form>
);

export default CollectionFilters;
