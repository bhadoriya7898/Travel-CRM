import Button from "../../../../components/ui/Button";
import InputBox from "../../../../components/ui/InputBox";
import Selector from "../../../../components/ui/Selector";
import { FiSearch } from "react-icons/fi";
import ExportToExcel from "../../../../components/majorComponent/ExportToExcel";

const ProfitLossFilters = ({
  register,
  control,
  setValue,
  handleSubmit,
  reset,
  isSubmitting,
  onSubmit,
  destinationOptions,
  filteredBranches,
  tbColumns,
  dataColumns,
  fetchProfitAndLossDetails,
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

    <Selector
      control={control}
      id={"destination"}
      label=""
      register={register}
      setValue={setValue}
      options={destinationOptions}
      className=""
      required={false}
    />

    <Button loading={isSubmitting} type="submit">
      <FiSearch />
    </Button>
    <Button
      type="button"
      onClick={() => {
        reset();
        fetchProfitAndLossDetails();
      }}
    >
      Reset
    </Button>

    <ExportToExcel
      data={filteredBranches}
      columns={tbColumns}
      fileName="Profit_Loss_Report"
      summaryData={dataColumns.map((col) => ({
        label: col.label,
        count: col.count,
      }))}
      summaryTitle="Report Summary"
      buttonText="Export"
      disabled={filteredBranches.length === 0}
    />
  </form>
);

export default ProfitLossFilters;
