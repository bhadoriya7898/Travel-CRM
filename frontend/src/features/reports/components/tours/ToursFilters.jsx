// src/pages/Reports/components/ToursFilters.jsx

import Button from "../../../../components/ui/Button";
import InputBox from "../../../../components/ui/InputBox";
import { FiSearch } from "react-icons/fi";
import ExportToExcel from "../../../../components/majorComponent/ExportToExcel";

const ToursFilters = ({
  register,
  handleSubmit,
  reset,
  isSubmitting,
  onSubmit,
  tbColumns,
  currentData,
  fetchToursReport,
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

    {/* Buttons Row */}
    <div className="col-span-1 sm:col-span-2 lg:col-span-4 flex flex-wrap gap-3 items-center">

      <Button loading={isSubmitting} type="submit">
        <FiSearch />
      </Button>

      <Button
        type="button"
        onClick={() => {
          reset();
          fetchToursReport({});
        }}
      >
        Reset
      </Button>

      <ExportToExcel
        data={currentData}
        columns={tbColumns}
        fileName="Tours_Report"
        buttonText="Export"
        disabled={currentData.length === 0}
      />

    </div>
  </form>
);

export default ToursFilters;