import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axiosInstance from "../../../../utils/axiosInstance";
import ActiveToggleButton from "../../../ui/ActiveToggleButton";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";
import ModalContainer from "../../../ui/ModalContainer";
import TextAreaBox from "../../../ui/TextAreaBox";
import FileDropper from "../../../ui/FilesDropper";

const AddDayItinerary = ({ onChange, branch, fetchDayItineraryDetails }) => {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      branch: "",
      title: "",
      destination: "",
      details: "",
      status: "",
      image: "",
    },
  });

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch,
      };

      const res = await axiosInstance.post(
        "admin-settings/day-itinerary/create",
        payload,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      toast.success(res.data.message);
      onChange();
      fetchDayItineraryDetails();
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
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Add Day Itinerary
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <span className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="Destination"
              id="destination"
              register={register}
              registerOptions={{ required: "Destination is required" }}
              errorMessage={errors?.destination?.message}
              type="text"
              placeholder="Indore"
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Title"
              id="title"
              register={register}
              registerOptions={{ required: "Title is required" }}
              errorMessage={errors?.title?.message}
              type="text"
              placeholder="Itinerary"
              className="w-full"
              bg="bg-white"
            />
          </span>
          <TextAreaBox
            label="Details"
            id="details"
            register={register}
            registerOptions={{ required: "Details are required" }}
            errorMessage={errors?.details?.message}
            placeholder="Details..."
            className="w-full"
            bg="bg-white"
          />
          <ActiveToggleButton
            className="w-full"
            id="status"
            register={register}
            control={control}
          />
          <FileDropper
            setValue={setValue}
            register={register}
            name="image"
            multiple={false}
            accept="image/*"
          />
        </div>

        <div className="flex justify-end w-full gap-[10px]">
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

const EditDayItinerary = ({
  onChange,
  branch,
  fetchDayItineraryDetails,
  data,
}) => {
  const {
    register,
    handleSubmit,

    control,
    setValue,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      ...data,
    },
  });

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch,
      };

      const res = await axiosInstance.put(
        "admin-settings/day-itinerary/update",
        payload,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      toast.success(res.data.message);
      onChange();
      fetchDayItineraryDetails();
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
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Edit Day Itinerary
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <span className="w-full flex flex-row gap-[22px]">
            <InputBox
              label="Destination"
              id="destination"
              register={register}
              registerOptions={{ required: "Destination is required" }}
              errorMessage={errors?.destination?.message}
              type="text"
              placeholder="Indore"
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Title"
              id="title"
              register={register}
              registerOptions={{ required: "Title is required" }}
              errorMessage={errors?.title?.message}
              type="text"
              placeholder="Itinerary"
              className="w-full"
              bg="bg-white"
            />
          </span>
          <TextAreaBox
            label="Details"
            id="details"
            register={register}
            registerOptions={{ required: "Details are required" }}
            errorMessage={errors?.details?.message}
            placeholder="Details..."
            className="w-full"
            bg="bg-white"
          />
          <ActiveToggleButton
            className="w-full"
            id="status"
            register={register}
            control={control}
          />
          <FileDropper
            setValue={setValue}
            register={register}
            name="image"
            multiple={false}
            accept="image/*"
          />
        </div>

        <div className="flex justify-end w-full gap-[10px]">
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

export { AddDayItinerary, EditDayItinerary };
