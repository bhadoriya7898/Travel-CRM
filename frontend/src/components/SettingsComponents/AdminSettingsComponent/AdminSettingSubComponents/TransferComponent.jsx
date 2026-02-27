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
import Selector from "../../../ui/Selector";
import useBranchDestinations from "../../../../features/itinerary/hooks/useBranchDestinations";


const AddTransfer = ({ onChange, branch, reFetchDetails }) => {
  const destinationOptions = useBranchDestinations(branch);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = useForm();

  const onFormSubmit = async (transferData) => {
    try {
      const payload = {
  ...transferData,
  branch,
  destination: transferData.destination?.value || transferData.destination,
};

      console.log(payload);
      const { data } = await axiosInstance.post(
        `admin-settings/transfer/create`,
        payload,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      if (!data.success) {
        toast.error("Failed to create transfer. Please try again.");
        return;
      }
      toast.success("Transfer created successfully");
      reFetchDetails();
      onChange();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
      onChange();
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
            Add Transfer
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full min-w-0">
          <span className="w-full flex flex-row gap-[22px] justify-between min-w-0">
            <InputBox
              id="name"
              label="Transfer Name"
              register={register}
              registerOptions={{ required: "Transfer Name is required" }}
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
            label="Transfer Details"
            id="transferDetails"
            register={register}
            registerOptions={{ required: "Transfer Details are required" }}
            errorMessage={errors?.transferDetails?.message}
            placeholder="Details about transfer"
            className="w-full"
            bg="bg-white"
          />
          <FileDropper
            setValue={setValue}
            title="Upload Transfer Documents"
            subtitle="Upload multiple files: Excel, PDF, Images, etc."
            register={register}
            name="image"
          />
          <ActiveToggleButton
            id="status"
            className="w-full"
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

const EditTransfer = ({ onChange, branch, defaultData, reFetchDetails }) => {
  const destinationOptions = useBranchDestinations(branch);
const {
  register,
  handleSubmit,
  setValue,
  control,
  formState: { isSubmitting, errors },
} = useForm({
  defaultValues: { ...defaultData },
});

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

      await axiosInstance.put(`admin-settings/transfer/update`, payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Transfer updated successfully");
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
            Edit Transfer
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full min-w-0">
          <span className="w-full flex flex-row gap-[22px] justify-between min-w-0">
            <InputBox
              id="name"
              label="Transfer Name"
              register={register}
              registerOptions={{ required: "Transfer Name is required" }}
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
            label="Transfer Details"
            id="transferDetails"
            register={register}
            registerOptions={{ required: "Transfer Details are required" }}
            errorMessage={errors?.transferDetails?.message}
            placeholder="Details about transfer"
            className="w-full"
            bg="bg-white"
          />
          <FileDropper
            setValue={setValue}
            title="Upload Transfer Documents"
            subtitle="Upload multiple files: Excel, PDF, Images, etc."
            register={register}
            name="image"
          />
          <ActiveToggleButton
            id="status"
            className="w-full"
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

const UpdateTransferPrice = ({
  onChange,
  defaultData,
  branch,
  reFetchDetails,
}) => {
  const transferId = defaultData._id;
  const [editPriceData, setEditPriceData] = useState(null);
  const cannotAddMore = checkTransferTypes(defaultData.price);
  console.log(cannotAddMore);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    watch,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      id: null,
      fromDate: "",
      toDate: "",
      type: "SIC",
      adultRate: 0,
      childRate: 0,
      vehicleCost: 0,
      capacity: 0,
    },
  });

  const selectedType = watch("type");

  const handleEdit = (row) => {
    setEditPriceData(row);
    reset({
      ...row,
      capacity: Number(row.capacity),
      adultRate: Number(row.adultRate),
      childRate: Number(row.childRate),
      vehicleCost: Number(row.vehicleCost),
    });
    setValue("type", row.type);
  };

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        capacity: Number(data?.capacity || 0),
        adultRate: Number(data?.adultRate || 0),
        childRate: Number(data?.childRate || 0),
        vehicleCost: Number(data?.vehicleCost || 0),
        branch,
      };
      const res = await axiosInstance.put(
        `admin-settings/transfer/update/${transferId}`,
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

  const tbColumns = [
    { key: "fromDate", label: "From" },
    { key: "toDate", label: "To" },
    { key: "type", label: "Type" },
    { key: "adultRate", label: "Adult Rate(₹)" },
    { key: "childRate", label: "Child Rate(₹)" },
    { key: "vehicleCost", label: "Vehicle Cost" },
    { key: "capacity", label: "Vehicle Capacity" },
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
              errorMessage={errors?.toDate?.message}
            />
            <Selector
              control={control}
              id="type"
              label="Type"
              register={register}
              setValue={setValue}
              options={[
                { label: "SIC", value: "SIC" },
                { label: "PVT", value: "PVT" },
              ]}
              required
            />
            {selectedType === "PVT" ? (
              <>
                <InputBox
                  id="vehicleCost"
                  label="Vehicle Cost"
                  register={register}
                  type="number"
                  placeholder="300"
                  className=""
                  bg="bg-white"
                  registerOptions={{ required: "Vehicle Cost is required" }}
                  errorMessage={errors?.vehicleCost?.message}
                />
                <InputBox
                  id="capacity"
                  label="Vehicle Capacity"
                  register={register}
                  type="number"
                  placeholder="300"
                  className=""
                  bg="bg-white"
                  min={0}
                  registerOptions={{ required: "Vehicle Capacity is required" }}
                  errorMessage={errors?.capacity?.message}
                />
              </>
            ) : (
              <>
                <InputBox
                  id="adultRate"
                  label="Adult Rate"
                  register={register}
                  type="number"
                  placeholder="9"
                  className=""
                  bg="bg-white"
                  registerOptions={{ required: "Adult Rate is required" }}
                  errorMessage={errors?.adultRate?.message}
                />
                <InputBox
                  id="childRate"
                  label="Child Rate"
                  register={register}
                  type="number"
                  placeholder="3"
                  className=""
                  bg="bg-white"
                  registerOptions={{ required: "Child Rate is required" }}
                  errorMessage={errors?.childRate?.message}
                />
              </>
            )}
            {(!cannotAddMore || editPriceData) && (
              <Button
                loading={isSubmitting}
                type="submit"
                className="bg-primary text-white"
              >
                {editPriceData ? "Save" : "Add"}
              </Button>
            )}
            {editPriceData && (
              <Button
                onClick={() => {
                  setEditPriceData(null);
                  reset();
                  setValue("type", "SIC");
                }}
                type="button"
                className=""
              >
                Reset
              </Button>
            )}
          </span>
        </div>

        <div className="flex flex-wrap w-full min-w-0">
          <div className="w-full overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <TableLayout columns={tbColumns} className="w-full" variant="modern" >
              {defaultData?.price
                ?.slice()
                .reverse()
                .map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    {tbColumns.map((col) => (
                      <td
                        key={col.key}
                        className="px-6 py-4 text-text-primary text-center align-middle whitespace-nowrap first:text-left last:text-right"
                      >
                        {col.key === "Edit" ? (
                          <button
                            type="button"
                            onClick={() => handleEdit(row)}
                            className="text-primary hover:text-primary-dark font-medium underline underline-offset-2 cursor-pointer"
                          >
                            Edit
                          </button>
                        ) : (
                          row[col.key]
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
            </TableLayout>
          </div>
        </div>
      </form>
    </ModalContainer>
  );
};

const checkTransferTypes = (price = []) => {
  let sic = 0,
    pvt = 0;
  price.forEach(({ type }) => {
    if (type === "SIC") {
      sic += 1;
    } else {
      pvt += 1;
    }
  });
  return sic >= 1 && pvt >= 1;
};

export { AddTransfer, EditTransfer, UpdateTransferPrice };
