// src/pages/Reports/components/ProfitLossFilters.jsx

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
    className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
  >
    {/* From Date */}
    <InputBox
      id="fromDate"
      type="date"
      label="From Date"
      placeholder="DD-MM-YYYY"
      register={register}
      className="w-full"
    />

    {/* To Date */}
    <InputBox
      id="toDate"
      type="date"
      label="To Date"
      placeholder="DD-MM-YYYY"
      register={register}
      className="w-full"
    />

    {/* Keyword */}
    <InputBox
      id="Keyword"
      type="text"
      label="Keyword"
      placeholder="Keyword"
      register={register}
      className="w-full"
    />

    {/* Destination */}
    <Selector
      control={control}
      id="destination"
      label="Destination"
      register={register}
      setValue={setValue}
      options={destinationOptions}
      required={false}
      className="w-full"
    />

    {/* Buttons Section */}
    <div className="col-span-1 sm:col-span-2 lg:col-span-4 flex flex-wrap gap-3 items-center">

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

    </div>
  </form>
);

export default ProfitLossFilters;