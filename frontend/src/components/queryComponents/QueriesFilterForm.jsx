// src/pages/Queries/QueriesFilterForm.jsx
import { useEffect, useMemo, useState } from "react";
import Button from "../ui/Button";
import InputBox from "../ui/InputBox";
import Selector from "../ui/Selector";
import { FiSearch } from "react-icons/fi";
import axiosInstance from "../../utils/axiosInstance";

const queryStatus = [
  { label: "All", value: "" },
  { label: "New", value: "new" },
  { label: "Active", value: "active" },
  { label: "No Connect", value: "no_connect" },
  { label: "Hot Lead", value: "hot_lead" },
  { label: "Proposal Sent", value: "proposal_sent" },
  { label: "Follow Up", value: "follow_up" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Cancelled", value: "cancelled" },
  { label: "Invalid", value: "invalid" },
  { label: "Future Plan", value: "future_plan" },
];

const QueriesFilterForm = ({
  watch,
  register,
  control,
  setValue,
  rolesByBranch,
  selectedBranch,
  isSubmitting,
  onSubmit,
  onResetFilters,
}) => {
  const [destinations, setDestinations] = useState([]);
  const [sources, setSources] = useState([]);
  const statusChange = watch("status");
  const sourceOptions = useMemo(
    () => [{ label: "All Sources", value: "" }, ...sources],
    [sources]
  );
  const destinationOptions = useMemo(
    () => [{ label: "All Destination", value: "" }, ...destinations],
    [destinations]
  );
  useEffect(() => {
    const fetchDestinationsByBranch = async () => {
      try {
        const res = await axiosInstance.get(
          `/admin-settings/destination/get/${selectedBranch._id}`
        );
        setDestinations(
          res.data.destinations.map(({ name }) => ({
            label: name,
            value: name,
          }))
        );
      } catch (error) {
        console.log(error);
      }
    };
    if (selectedBranch) {
      fetchDestinationsByBranch();
    }
  }, [selectedBranch]);
  useEffect(() => {
    const fetchSourcesByBranch = async () => {
      try {
        const { data } = await axiosInstance.get(
          `/admin-settings/lead-source/get/${selectedBranch._id}`
        );
        setSources(
          data.leadSources.map(({ name }) => ({
            label: name,
            value: name,
          }))
        );
      } catch (error) {
        console.log(error);
      }
    };
    if (selectedBranch) {
      fetchSourcesByBranch();
    }
  }, [selectedBranch]);

  useEffect(() => {
    onSubmit();
  }, [statusChange]);
  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      <InputBox
        id="fromDate"
        type="date"
        label="From Date"
        placeholder="DD-MM-YYYY"
        register={register}
        className="w-full"
      />

      <InputBox
        id="toDate"
        type="date"
        label="To Date"
        placeholder="DD-MM-YYYY"
        register={register}
        className="w-full"
      />

      <InputBox
        id="keyword"
        type="text"
        label="Keyword"
        placeholder="Keyword"
        register={register}
        className="w-full"
      />

      <div className="w-full">
        <Selector
          control={control}
          id="destination"
          label="Destination"
          register={register}
          setValue={setValue}
          options={destinationOptions}
        />
      </div>

      <div className="w-full">
        <Selector
          control={control}
          id="user"
          label="Assign To"
          register={register}
          setValue={setValue}
          options={[
            { label: "All", value: "" },
            ...(rolesByBranch[selectedBranch?._id]?.map((role) => ({
              label: role?.name,
              value: role?._id,
            })) || []),
          ]}
        />
      </div>

      <div className="w-full">
        <Selector
          control={control}
          id="leadSource"
          label="Source"
          register={register}
          setValue={setValue}
          options={sourceOptions}
        />
      </div>

      <div className="w-full">
        <Selector
          control={control}
          id="type"
          label="Client type"
          register={register}
          setValue={setValue}
          options={[
            { label: "All", value: "" },
            { label: "Client", value: "Client" },
            { label: "Agent", value: "Agent" },
            { label: "Corporate", value: "Corporate" },
          ]}
        />
      </div>

      <div className="w-full">
        <Selector
          control={control}
          id="status"
          label="Status"
          register={register}
          setValue={setValue}
          options={queryStatus}
        />
      </div>

      <div className="col-span-1 sm:col-span-2 lg:col-span-4 flex flex-wrap gap-3 justify-start lg:justify-end">
        <Button loading={isSubmitting} type="submit" className="shrink-0">
          <FiSearch />
        </Button>

        <Button
          onClick={onResetFilters}
          className="bg-primary text-white shrink-0"
          type="button"
        >
          Reset
        </Button>
      </div>
    </form>
  );
};

export default QueriesFilterForm;
