import { useForm } from "react-hook-form";
import Editor from "../../../majorComponent/Editor";
import InputBox from "../../../ui/InputBox";
import Selector from "../../../ui/Selector";
import Button from "../../../ui/Button";
import { toast } from "react-toastify";

const EditAccommodationForm = ({
  defaultData,
  selectedDate,
  itineraryDetails,
  updateAccommodation,
  onClose,
  fetchItinerary,
}) => {
  const {
    control,
    register,
    setValue,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: { ...defaultData } });

  const onFormSubmit = async (data) => {
    const payload = {
      data: { ...data },
      day: selectedDate,
    };
    try {
      const res = await updateAccommodation(data._id, payload);
      if (!res.data.success) {
        toast.error(res.data.message);
        return;
      }
      onClose();
      fetchItinerary();
      toast.success(res.data.message);
    } catch (error) {
      console.log(error);
      toast.error("Failed to updated accommodation");
    }
  };
  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <div className="w-full flex flex-col gap-[20px]">
        <div className="w-full flex flex-row gap-[20px]  justify-between flex-wrap md:flex-wrap ">
          {/* <Selector
            control={control}
            id={"supplier"}
            label="Suppliers"
            register={register}
            setValue={setValue}
            options={suppliersData}
            // defaultValue={defaultData}
            className={"!max-w-full"}
            required
          /> */}

          <InputBox
            id={"name"}
            label={"Hotel Name"}
            register={register}
            type="text"
            isfrezz={defaultData.insertionType === "auto"}
            placeholder="Hotel Name"
            defaultValue={defaultData?.name}
            registerOptions={{ required: "Hotel name is required" }}
            errorMessage={errors?.name?.message}
          />

          <Selector
            control={control}
            id={"category"}
            label="Category"
            register={register}
            setValue={setValue}
            options={
              defaultData?.insertionType === "auto"
                ? [
                    {
                      label: String(defaultData.category),
                      value: defaultData.category,
                    },
                  ]
                : [
                    { label: "1", value: 1 },
                    { label: "2", value: 2 },
                    { label: "3", value: 3 },
                    { label: "4", value: 4 },
                    { label: "5", value: 5 },
                  ]
            }
            className={"!w-full"}
            required
          />

          <InputBox
            id={"roomType"}
            label={"Room Type"}
            register={register}
            type="text"
            placeholder="--"
            isfrezz={defaultData?.insertionType === "auto"}
          />

          <InputBox
            id={"mealPlan"}
            label={"Meal Plan"}
            register={register}
            type="text"
            placeholder="--"
            isfrezz={defaultData?.insertionType === "auto"}
          />
        </div>
        <div className="w-full flex flex-col justify-between gap-[20px]   px-[10px] py-[20px]  rounded-[20px] bg-secondery flex-wrap md:flex-wrap">
          <span>Enter No Of Rooms</span>
          <div className="w-full flex flex-row justify-between gap-[20px]    flex-wrap md:flex-wrap">
            <InputBox
              id={"single"}
              label={"Single"}
              register={register}
              registerOptions={{ valueAsNumber: true, min: 0 }}
              type="number"
              defaultValue={0}
              className={"!"}
              bg={"!bg-secondery"}
            />
            <InputBox
              id={"double"}
              label={"Double"}
              register={register}
              registerOptions={{ valueAsNumber: true, min: 0 }}
              type="number"
              defaultValue={0}
              className={"!"}
              bg={"!bg-secondery"}
            />
            <InputBox
              id={"triple"}
              label={"Triple"}
              registerOptions={{ valueAsNumber: true, min: 0 }}
              register={register}
              type="number"
              defaultValue={0}
              className={"!"}
              bg={"!bg-secondery"}
            />
            <InputBox
              id={"quad"}
              label={"Quad"}
              registerOptions={{ valueAsNumber: true, min: 0 }}
              register={register}
              type="number"
              defaultValue={0}
              className={"!"}
              bg={"!bg-secondery"}
            />
            <InputBox
              id={"cnb"}
              label={"CNB"}
              register={register}
              type="number"
              registerOptions={{ valueAsNumber: true, min: 0 }}
              defaultValue={0}
              className={"!"}
              bg={"!bg-secondery"}
            />{" "}
            <InputBox
              id={"cwb"}
              label={"CWB"}
              register={register}
              registerOptions={{ valueAsNumber: true, min: 0 }}
              type="number"
              defaultValue={0}
              className={"!"}
              bg={"!bg-secondery"}
            />
          </div>
        </div>
        <div className="w-full flex flex-row justify-between gap-[20px]   px-[10px] py-[20px]  rounded-[20px] bg-secondery flex-wrap md:flex-wrap">
          <InputBox
            id={"checkInDate"}
            label={"Check In Date"}
            register={register}
            registerOptions={{
              required: "Check in date is required",
            }}
            errorMessage={errors?.checkInDate?.message}
            min={
              selectedDate
                ? new Date(selectedDate).toISOString().split("T")[0]
                : ""
            }
            max={
              selectedDate
                ? new Date(selectedDate).toISOString().split("T")[0]
                : ""
            }
            type="date"
            placeholder="--"
            className={"  "}
            bg={"!bg-secondery"}
            required
          />
          <InputBox
            id={"checkOutDate"}
            label={"Check Out Date"}
            register={register}
            min={
              selectedDate
                ? new Date(selectedDate).toISOString().split("T")[0]
                : ""
            }
            max={
              itineraryDetails?.endDate
                ? new Date(itineraryDetails.endDate).toISOString().split("T")[0]
                : ""
            }
            type="date"
            placeholder="--"
            className={""}
            bg={"!bg-secondery"}
            registerOptions={{
              required: "Check out date is required",
            }}
            errorMessage={errors?.checkOutDate?.message}
          />
          <InputBox
            id={"checkInTime"}
            label={"Check In Time"}
            register={register}
            type="time"
            placeholder="--"
            className={""}
            bg={"!bg-secondery"}
            registerOptions={{
              required: "Check in time is required",
            }}
            errorMessage={errors?.checkInTime?.message}
          />

          <InputBox
            id={"checkOutTime"}
            label={"Check Out Time"}
            register={register}
            type="time"
            placeholder="--"
            className={""}
            bg={"!bg-secondery"}
            registerOptions={{
              required: "Check out time is required",
            }}
            errorMessage={errors?.checkOutTime?.message}
          />
        </div>
        <div className="w-full flex flex-col  gap-[20px]   py-[20px] pb-[40px]  rounded-[20px] ">
          <Editor
            control={control}
            id={"description"}
            title={"Description"}
            value={""}
          />
        </div>
        <div className="flex justify-between flex-wrap md:flex-nowrap">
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
  );
};

export default EditAccommodationForm;
