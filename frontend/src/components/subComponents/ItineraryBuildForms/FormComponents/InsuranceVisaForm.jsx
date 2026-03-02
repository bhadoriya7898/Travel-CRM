/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Selector from "../../../ui/Selector";
import InputBox from "../../../ui/InputBox";
import Editor from "../../../majorComponent/Editor";
import Button from "../../../ui/Button";
import { toast } from "react-toastify";

const InsuranceVisaForm = ({
  onSave,
  day = 1,
  suppliers,
  selectedDate,
  itinerariesDetails,
  postInsurance,
  onSubmitSuccess,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm();

  const [suppliersData, setSuppliersData] = useState([]);

  const setDatesAndPersons = () => {
    if (selectedDate) {
      setValue("date", new Date(selectedDate).toISOString().split("T")[0]);
    }
    setValue("adult", itinerariesDetails?.adult || 0);
    setValue("child", itinerariesDetails?.child || 0);
  };

  const handleResetForm = () => {
    reset();
    setDatesAndPersons();
  };

  useEffect(() => {
    const supp =
      suppliers?.map((item) => ({
        label: `${item?.firstName} ${item?.lastName}`,
        value: item?._id,
      })) || [];
    setSuppliersData(supp);
  }, [suppliers]);

  useEffect(() => {
    if (selectedDate) {
      handleResetForm();
    }
  }, [selectedDate, itinerariesDetails]);

  const onFormSubmit = async (data) => {
    try {
      const supplier = suppliers.find(
        ({ _id }) => _id.toString() === data.supplier
      );
      const payload = {
        data: { ...data, supplier },
        day: selectedDate,
        insertionType: "manual",
      };
      console.log(payload);

      const { data: res } = await postInsurance(payload);

      if (!res.success) {
        toast.error(res.message || "Failed to add insurance");
        return;
      }

      toast.success(res.message || "Insurance added successfully");
      handleResetForm();
      onSubmitSuccess();
    } catch (error) {
      console.error(error);
      toast.error("Failed to add insurance. Please try again.");
    }
  };

  const minMaxDate = selectedDate
    ? new Date(selectedDate).toISOString().split("T")[0]
    : "";

  return (
    <div className="flex flex-col gap-5 w-full min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 min-w-0">
        <h1 className="font-outfit font-medium text-xl sm:text-2xl lg:text-3xl">
          Insurance / Visa in <span className="text-primary">Day {day}</span>
        </h1>
        <Button onClick={handleResetForm} className="w-full sm:w-auto bg-red-600 text-white justify-center">
          Reset
        </Button>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)}>
        <div className="w-full flex flex-col gap-4 min-w-0">
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 min-w-0">
            <InputBox
              id="name"
              label="Name"
              register={register}
              type="text"
              placeholder="--"
              className="w-full"
              registerOptions={{
                required: "Name is required",
              }}
              errorMessage={errors?.name?.message}
            />

            <Selector
              control={control}
              id="supplier"
              label="Suppliers"
              register={register}
              setValue={setValue}
              options={suppliersData}
              className="w-full"
              required
            />

            <InputBox
              id="adult"
              label="No of Adult"
              register={register}
              type="number"
              defaultValue={itinerariesDetails?.adult || 0}
              className="w-full"
              bg="bg-white"
              registerOptions={{
                required: "No of adult is required",
                valueAsNumber: true,
                min: 0,
              }}
              errorMessage={errors?.adult?.message}
            />

            <InputBox
              id="child"
              label="No Of Child"
              register={register}
              type="number"
              defaultValue={itinerariesDetails?.child || 0}
              className="w-full"
              bg="bg-white"
              registerOptions={{
                required: "Number of child required",
                valueAsNumber: true,
                min: 0,
              }}
              errorMessage={errors?.child?.message}
            />

            <InputBox
              id="date"
              label="Date"
              register={register}
              type="date"
              min={minMaxDate}
              max={minMaxDate}
              defaultValue={minMaxDate}
              placeholder="DD-MM-YYYY"
              className="w-full"
              bg="!bg-secondery"
              registerOptions={{
                required: "Date is required",
              }}
              errorMessage={errors?.date?.message}
            />
          </div>

          <div className="w-full flex flex-col gap-4 py-4 rounded-2xl min-w-0">
            <Editor control={control} id="description" title="Description" />
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-end gap-3 min-w-0">
            <Button
              onClick={onSave}
              type="button"
              className="bg-transparent border-primary border-1 text-primary w-full sm:w-auto justify-center"
            >
              Next
            </Button>
            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white w-full sm:w-auto justify-center"
            >
              Submit
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default InsuranceVisaForm;
