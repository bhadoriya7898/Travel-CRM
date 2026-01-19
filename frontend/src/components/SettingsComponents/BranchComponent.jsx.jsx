import axiosInstance from "../../utils/axiosInstance";
import ActiveToggleButton from "../ui/ActiveToggleButton";
import Button from "../ui/Button";
import InputBox from "../ui/InputBox";
import ModalContainer from "../ui/ModalContainer";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const AddBranch = ({ onChange }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      name: "",
      destination: "",
      status: "",
    },
  });

  const onFormSubmit = async (branchData) => {
    try {
      const { data } = await axiosInstance.post("/branches/create", branchData);
      if (!data.success) {
        toast.error("Failed to add branch. Please try again");
        return;
      }
      toast.success(data.message);
      onChange();
    } catch (error) {
      console.error("Error edit branch:", error);
      toast.error("Failed to add branch. Please try again");
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[561px]  bg-white  rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Add Branch
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <InputBox
            label="Name"
            id="name"
            register={register}
            type="text"
            placeholder="Travfal"
            className="w-full"
            bg="bg-white"
            registerOptions={{ required: "Name is required" }}
            errorMessage={errors?.name?.message}
          />
          <InputBox
            label="Destination"
            id="destination"
            register={register}
            type="text"
            placeholder="Chardham"
            className="w-full"
            bg="bg-white"
            registerOptions={{ required: "Destination is required" }}
            errorMessage={errors?.destination?.message}
          />

          <ActiveToggleButton
            className="w-full"
            id={"status"}
            register={register}
            control={control}
          />
        </div>

        <div className="flex justify-end w-full gap-[10px]">
          <Button
            onClick={onChange}
            className="border-1  border-border-color  !w-[50%] justify-center"
          >
            Cancel
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-center text-white !w-[50%]  justify-center"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

const EditBranch = ({ onChange, data }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      branchId: data._id,
      ...data,
    },
  });

  const onFormSubmit = async (branchData) => {
    try {
      const { data } = await axiosInstance.put("/branches/update", branchData);
      if (!data.success) {
        toast.error("Failed to edit branch. Please try again");
        return;
      }
      toast.success(data.message);
      onChange();
    } catch (error) {
      console.error("Error edit branch:", error);
      toast.error("Failed to edit branch. Please try again");
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[561px]  bg-white  rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Edit Branch
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <InputBox
            label="Name"
            id="name"
            register={register}
            type="text"
            placeholder="Travfal"
            className="w-full"
            bg="bg-white"
            registerOptions={{ required: "Name is required" }}
            errorMessage={errors?.name?.message}
          />
          <InputBox
            label="Destination"
            id="destination"
            register={register}
            type="text"
            placeholder="Chardham"
            className="w-full"
            bg="bg-white"
            registerOptions={{ required: "Destination is required" }}
            errorMessage={errors?.destination?.message}
          />

          <ActiveToggleButton
            className="w-full"
            id={"status"}
            register={register}
            control={control}
          />
        </div>

        <div className="flex justify-end w-full gap-[10px]">
          <Button
            onClick={onChange}
            className="border-1  border-border-color  !w-[50%] justify-center"
          >
            Cancel
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-center text-white !w-[50%]  justify-center"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};
export { AddBranch, EditBranch };
