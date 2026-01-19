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
    <div className="flex flex-col gap-[30px] flex-wrap">
      <div className="flex justify-between">
        <h1 className="font-outfit font-medium text-[28px]">
          Insurance / Visa in <span className="text-primary">Day {day}</span>
        </h1>
        <Button onClick={handleResetForm} className="bg-red-600 text-white">
          Reset
        </Button>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)}>
        <div className="w-full flex flex-col gap-[20px]">
          <div className="w-full flex flex-row gap-[20px] justify-between flex-wrap md:flex-wrap">
            <InputBox
              id="name"
              label="Name"
              register={register}
              type="text"
              placeholder="--"
              className="!w-full"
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
              className="!max-w-full"
              required
            />

            <InputBox
              id="adult"
              label="No of Adult"
              register={register}
              type="number"
              defaultValue={itinerariesDetails?.adult || 0}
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
              className="!w-full"
              bg="!bg-secondery"
              registerOptions={{
                required: "Date is required",
              }}
              errorMessage={errors?.date?.message}
            />
          </div>

          <div className="w-full flex flex-col gap-[20px] px-[10px] py-[20px] pb-[40px] rounded-[20px]">
            <Editor control={control} id="description" title="Description" />
          </div>

          <div className="flex justify-between flex-wrap md:flex-nowrap">
            <Button
              onClick={onSave}
              type="button"
              className="bg-transparent border-primary border-1 text-primary !w-fit"
            >
              Next
            </Button>
            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white !w-fit"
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
