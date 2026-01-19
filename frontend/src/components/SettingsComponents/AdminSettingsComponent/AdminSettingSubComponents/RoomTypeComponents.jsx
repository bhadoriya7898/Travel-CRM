import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axiosInstance from "../../../../utils/axiosInstance";
import ActiveToggleButton from "../../../ui/ActiveToggleButton";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";
import ModalContainer from "../../../ui/ModalContainer";

const AddRoomType = ({ onChange, branch, fetchRoomTypeDetails }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      branch: "",
      name: "",
      status: "",
    },
  });

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch,
      };
      const res = await axiosInstance.post(
        "admin-settings/room-type/create",
        payload
      );
      toast.success(res.data.message);
      onChange();
      fetchRoomTypeDetails();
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
            Add Room
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <InputBox
            label="Room"
            id="name"
            register={register}
            registerOptions={{ required: "Room name is required" }}
            errorMessage={errors?.name?.message}
            type="text"
            placeholder="Single"
            className="w-full"
            bg="bg-white"
          />
          <ActiveToggleButton
            className="w-full"
            id="status"
            control={control}
            register={register}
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

const EditRoomType = ({ onChange, data, branch, fetchRoomTypeDetails }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      ...data,
    },
  });

  const onFormSubmit = async (formData) => {
    try {
      const payload = {
        ...formData,
        branch,
      };
      const res = await axiosInstance.put(
        "admin-settings/room-type/update",
        payload
      );
      toast.success(res.data.message);
      onChange();
      fetchRoomTypeDetails();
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
            Edit Room
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <InputBox
            label="Room"
            id="name"
            register={register}
            registerOptions={{ required: "Room name is required" }}
            errorMessage={errors?.name?.message}
            type="text"
            placeholder="Single"
            className="w-full"
            bg="bg-white"
          />
          <ActiveToggleButton
            className="w-full"
            id="status"
            control={control}
            register={register}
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

export { AddRoomType, EditRoomType };
