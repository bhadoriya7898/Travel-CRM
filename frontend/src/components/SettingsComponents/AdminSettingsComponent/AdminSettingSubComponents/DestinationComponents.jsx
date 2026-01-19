import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axiosInstance from "../../../../utils/axiosInstance";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";
import ModalContainer from "../../../ui/ModalContainer";

const AddDestination = ({ onChange, branch, fetchDestinationDetails }) => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm();

  const onFormSubmit = async (data) => {
    try {
      const payload = { ...data, branch };
      const res = await axiosInstance.post(
        "admin-settings/destination/create",
        payload
      );
      if (res.data.success) {
        toast.success(res.data.message);
        onChange();
        fetchDestinationDetails();
      }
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
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Add Destination
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <InputBox
            label="Destination"
            id="name"
            register={register}
            registerOptions={{ required: "Destination is required" }}
            errorMessage={errors?.name?.message}
            type="text"
            placeholder="Kerala"
            className="w-full"
            bg="bg-white"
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

const EditDestination = ({
  onChange,
  data,
  branch,
  fetchDestinationDetails,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = useForm();

  useEffect(() => {
    if (data) reset(data);
  }, [data, reset]);

  const onFormSubmit = async (formData) => {
    try {
      const payload = { ...formData, branch };
      const res = await axiosInstance.put(
        "admin-settings/destination/update",
        payload
      );

      toast.success(res.data.message);
      onChange();
      fetchDestinationDetails();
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
            Edit Destination
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <InputBox
            label="Destination"
            id="name"
            register={register}
            registerOptions={{ required: "Destination is required" }}
            errorMessage={errors?.name?.message}
            type="text"
            placeholder="Kerala"
            className="w-full"
            bg="bg-white"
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

export { AddDestination, EditDestination };
