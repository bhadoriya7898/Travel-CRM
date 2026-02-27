import { useState, useEffect } from "react";

import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import TableLayout from "../../../../layout/TableLayout";
import axiosInstance from "../../../../utils/axiosInstance";
import ActiveToggleButton from "../../../ui/ActiveToggleButton";
import Button from "../../../ui/Button";
import FileDropper from "../../../ui/FilesDropper";
import InputBox from "../../../ui/InputBox";
import ModalContainer from "../../../ui/ModalContainer";
import TextAreaBox from "../../../ui/TextAreaBox";
import useBranchDestinations from "../../../../features/itinerary/hooks/useBranchDestinations";
import Selector from "../../../ui/Selector";

const AddActivity = ({ onChange, branch, reFetchDetails }) => {
  const destinationOptions = useBranchDestinations(branch);
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
    setValue,
    control,
  } = useForm();

  const onFormSubmit = async (data) => {
    try {
      const payload = {
  ...data,
  branch,
  destination: data.destination?.value || data.destination,
};

      delete payload.ActivityFiles;

      const res = await axiosInstance.post(
        `admin-settings/activity/create`,
        payload,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      toast.success(res.data.message);
      reFetchDetails();
      onChange();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px] min-w-0"
      >
        <div className="flex flex-row justify-between items-center min-w-0">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Add Activity
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full min-w-0">
          <span className="w-full flex flex-row gap-[22px] min-w-0">
            <InputBox
              id="name"
              label="Activity Name"
              register={register}
              registerOptions={{ required: "Activity Name is required" }}
              errorMessage={errors?.name?.message}
              type="text"
              placeholder="Indore"
              className="w-full"
              bg="bg-white"
            />
            <Selector
  control={control}
  id="destination"
  label="Destination"
  options={destinationOptions}
  setValue={setValue}
  register={register}
  required
/>

          </span>
          <TextAreaBox
            label="Activity Details"
            id="activityDetails"
            register={register}
            placeholder="Details about activity"
            className="w-full"
            bg="bg-white"
          />

          <FileDropper
            setValue={setValue}
            title="Upload Activity Image"
            register={register}
            name="image"
            multiple={false}
          />
          <ActiveToggleButton
            className="w-full"
            id="status"
            register={register}
            control={control}
          />
        </div>

        <div className="flex justify-end w-full gap-[10px] min-w-0">
          <Button
            onClick={onChange}
            className="border-1 border-border-color !w-[50%] justify-center"
          >
            Cancel
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-center text-white !w-[50%] justify-center"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

const EditActivity = ({ onChange, branch, defaultData, reFetchDetails }) => {
  const destinationOptions = useBranchDestinations(branch);



  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: { ...defaultData } });

    useEffect(() => {
  if (defaultData && destinationOptions.length > 0) {
    const selected = destinationOptions.find(
      (opt) => opt.value === defaultData.destination
    );

    setValue("destination", selected || null);
  }
}, [defaultData, destinationOptions, setValue]);

  const onFormSubmit = async (data) => {
    try {
      const payload = {
  ...data,
  branch,
  destination: data.destination?.value || data.destination,
};

      const res = await axiosInstance.put(
        `admin-settings/activity/update`,
        payload,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      toast.success(res.data.message);
      reFetchDetails();
      onChange();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px] min-w-0"
      >
        <div className="flex flex-row justify-between items-center min-w-0">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Edit Activity
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full min-w-0">
          <span className="w-full flex flex-row gap-[22px] justify-between min-w-0">
            <InputBox
              id="name"
              label="Activity Name"
              register={register}
              registerOptions={{ required: "Activity Name is required" }}
              errorMessage={errors?.name?.message}
              type="text"
              placeholder="Indore"
              className="w-full"
              bg="bg-white"
            />
            <Selector
  control={control}
  id="destination"
  label="Destination"
  options={destinationOptions}
  setValue={setValue}
  register={register}
  required
/>

          </span>
          <TextAreaBox
            label="Activity Details"
            id="activityDetails"
            register={register}
            registerOptions={{ required: "Activity details are required" }}
            errorMessage={errors?.activityDetails?.message}
            placeholder="Details about activity"
            className="w-full"
            bg="bg-white"
          />

          <FileDropper
            setValue={setValue}
            title="Upload Activity Image"
            register={register}
            name="image"
            multiple={false}
          />
          <ActiveToggleButton
            className="w-full"
            id="status"
            register={register}
            control={control}
          />
        </div>

        <div className="flex justify-end w-full gap-[10px] min-w-0">
          <Button
            onClick={onChange}
            className="border-1 border-border-color !w-[50%] justify-center"
          >
            Cancel
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-center text-white !w-[50%] justify-center"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

const UpdateActivityPrice = ({
  onChange,
  defaultData,
  branch,
  reFetchDetails,
}) => {
  const activityId = defaultData._id;
  const [editPriceData, setEditPriceData] = useState();

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      fromDate: "",
      toDate: "",
      adultRate: 0,
      childRate: 0,
    },
  });

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        adultRate: Number(data.adultRate),
        childRate: Number(data.childRate),
        branch,
      };

      const res = await axiosInstance.put(
        `admin-settings/activity/update/${activityId}`,
        payload
      );
      toast.success(res.data.message);

      reFetchDetails();
      onChange();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  const handleEdit = (row) => {
    setEditPriceData(row);
    reset({
      ...row,
    });
  };

  const tbColumns = [
    { key: "fromDate", label: "From" },
    { key: "toDate", label: "To" },
    { key: "adultRate", label: "Adult Rate" },
    { key: "childRate", label: "Child Rate" },
    { key: "Edit", label: "Edit" },
  ];

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="bg-white rounded-[40px] p-[20px] flex flex-col flex-wrap gap-[59px] min-w-0"
      >
        <div className="flex flex-row justify-between items-center min-w-0">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Update Price
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full min-w-0">
          <h1 className="text-[24px] font-medium text-text-primary">
            {defaultData.name}
          </h1>

          <span className="w-full flex flex-row flex-wrap gap-[22px] min-w-0">
            <InputBox
              id="fromDate"
              label="From Date"
              register={register}
              type="date"
              placeholder="DD-MM-YYYY"
              className=""
              bg="bg-white"
              registerOptions={{ required: "From Date is required" }}
              errorMessage={errors?.fromDate?.message}
            />
            <InputBox
              id="toDate"
              label="To Date"
              register={register}
              type="date"
              placeholder="DD-MM-YYYY"
              className=""
              bg="bg-white"
              registerOptions={{ required: "To Date is required" }}
              errorMessage={errors?.toDate?.message} // Add if you want to handle errors here
            />
            <InputBox
              id="adultRate"
              label="Adult Rate"
              register={register}
              type="number"
              bg="bg-white"
              registerOptions={{
                required: "Adult rate is required",
                valueAsNumber: true,
              }}
              errorMessage={errors?.adultRate?.message}
            />
            <InputBox
              id="childRate"
              label="Child Rate"
              register={register}
              type="number"
              className=""
              bg="bg-white"
              registerOptions={{ required: "Child rate is required" }}
              errorMessage={errors?.childRate?.message}
            />

            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white"
            >
              {editPriceData ? "Save" : "Add"}
            </Button>
            {editPriceData && (
              <Button
                onClick={() => setEditPriceData(null)}
                type="button"
                className=""
              >
                Reset
              </Button>
            )}
          </span>
        </div>

        <div className="flex flex-wrap w-full gap-[10px] min-w-0">
          <TableLayout columns={tbColumns} variant="modern" className="w-full">
            {defaultData?.price?.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-gray-50 transition-colors duration-200"
              >
                {tbColumns.map((col) => (
                  <td
                    key={col.key}
                    className="px-6 py-4 text-sm text-text-primary text-center align-middle whitespace-nowrap first:text-left last:text-right"
                  >
                    {col.key === "Edit" ? (
                      <div className="flex justify-center items-center w-full h-full min-w-0">
                        <Button type="button" onClick={() => handleEdit(row)}>
                          Edit
                        </Button>
                      </div>
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </TableLayout>
        </div>
      </form>
    </ModalContainer>
  );
};

export { AddActivity, EditActivity, UpdateActivityPrice };
