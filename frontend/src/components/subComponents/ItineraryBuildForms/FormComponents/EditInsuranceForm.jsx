import { useForm } from "react-hook-form";
import Editor from "../../../majorComponent/Editor";
import InputBox from "../../../ui/InputBox";
import Selector from "../../../ui/Selector";
import Button from "../../../ui/Button";
import { toast } from "react-toastify";

const EditInsuranceForm = ({
  defaultData,
  selectedDate,
  updateInsurance,
  onClose,
  fetchItinerary,
}) => {
  const {
    control,
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: { ...defaultData } });

  const isAutoInserted = defaultData?.insertionType === "auto";

  const onFormSubmit = async (data) => {
    const payload = {
      data: { ...data },
      day: selectedDate,
    };
    console.log(payload);
    try {
      const res = await updateInsurance(data._id, payload);
      if (!res.data.success) {
        toast.error(res.data.message);
        return;
      }
      onClose();
      fetchItinerary();
      toast.success(res.data.message);
    } catch (error) {
      console.log(error);
      toast.error("Failed to update insurance");
    }
  };

  const minMaxDate = selectedDate
    ? new Date(selectedDate).toISOString().split("T")[0]
    : "";

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <div className="w-full flex flex-col gap-[20px]">
        <div className="w-full flex flex-row gap-[20px] justify-between flex-wrap md:flex-wrap">
          <InputBox
            id="name"
            label="Insurance Name"
            register={register}
            type="text"
            isfrezz={isAutoInserted}
            placeholder="Insurance Name"
            defaultValue={defaultData?.name}
            registerOptions={{ required: "Insurance name is required" }}
            errorMessage={errors?.name?.message}
          />
        </div>

        <div className="w-full flex flex-row justify-between gap-[20px] bg-secondery px-[10px] py-[15px] rounded-[20px] flex-wrap md:flex-nowrap">
          <InputBox
            id="date"
            label="Date"
            register={register}
            type="date"
            defaultValue={defaultData?.date}
            min={minMaxDate}
            max={minMaxDate}
            className="!w-full"
            bg="!bg-secondery"
            registerOptions={{ required: "Insurance date is required" }}
            errorMessage={errors?.date?.message}
          />

          <InputBox
            id="adult"
            label="No of Adult"
            register={register}
            type="number"
            defaultValue={defaultData?.adult || 0}
            bg="!bg-secondery"
            registerOptions={{
              required: "Number of adults is required",
              valueAsNumber: true,
              min: 0,
            }}
            errorMessage={errors?.adult?.message}
            isfrezz={isAutoInserted}
          />

          <InputBox
            id="child"
            label="No Of Child"
            register={register}
            type="number"
            defaultValue={defaultData?.child || 0}
            bg="!bg-secondery"
            registerOptions={{ valueAsNumber: true, min: 0 }}
            errorMessage={errors?.child?.message}
            isfrezz={isAutoInserted}
          />
        </div>

        <div className="w-full flex flex-col gap-[20px] py-[20px] pb-[40px] rounded-[20px]">
          <Editor
            control={control}
            id="description"
            title="Description"
            value={defaultData?.description || ""}
          />
        </div>

        <div className="flex justify-between flex-wrap md:flex-nowrap">
          <Button
            type="button"
            onClick={onClose}
            className="bg-transparent border-primary border-1 text-primary !w-fit"
          >
            Cancel
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-white !w-fit"
          >
            Update
          </Button>
        </div>
      </div>
    </form>
  );
};

export default EditInsuranceForm;
