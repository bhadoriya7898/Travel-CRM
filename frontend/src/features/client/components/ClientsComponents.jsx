import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Button from "../../../components/ui/Button";
import InputBox from "../../../components/ui/InputBox";
import ModalContainer from "../../../components/ui/ModalContainer";
import axiosInstance from "../../../utils/axiosInstance";

const AddClients = ({ onChange, branch, reFetchData }) => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch: branch._id,
      };
      const res = await axiosInstance.post("client/create", payload);
      console.log(res.data);
      toast.success(res.data.message);
      onChange();
      reFetchData();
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
        className="w-[561px]  bg-white  rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Add Client
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <span className="w-full flex flex-row flex-wrap gap-[22px]">
            <InputBox
              label="First Name"
              id="firstName"
              register={register}
              type="text"
              placeholder="First Name"
              className="w-[50%]"
              bg="bg-white"
              required
            />
            <InputBox
              label="Last Name"
              id="lastName"
              register={register}
              type="text"
              placeholder="Last Name"
              className="w-[50%]"
              bg="bg-white"
              required
            />
          </span>

          <span className="w-full flex flex-row flex-wrap gap-[22px]">
            <InputBox
              label="Email"
              id="email"
              register={register}
              type="email"
              placeholder="Email"
              className="w-[50%]"
              bg="bg-white"
              required
            />
            <InputBox
              label="Mobile"
              id="mobile"
              register={register}
              type="number"
              placeholder="Mobile"
              className="w-[50%]"
              bg="bg-white"
              required
            />
          </span>

          <span className="w-full flex flex-row flex-wrap gap-[22px]">
            <InputBox
              label="Email 2"
              id="secondEmail"
              register={register}
              type="email"
              placeholder="Email 2"
              className="w-[50%]"
              bg="bg-white"
              required
            />
            <InputBox
              label="Mobile 2"
              id="secondMobile"
              register={register}
              type="number"
              placeholder="Mobile 2"
              className="w-[50%]"
              bg="bg-white"
              required
            />
          </span>

          <InputBox
            label="City"
            id="city"
            register={register}
            type="text"
            placeholder="City"
            className="w-[50%]"
            bg="bg-white"
            required
          />
          <InputBox
            label="Address"
            id="address"
            register={register}
            type="text"
            placeholder="Address"
            className="w-[50%]"
            bg="bg-white"
            required
          />

          <span className="w-full flex flex-row flex-wrap gap-[22px]">
            <InputBox
              label="Date of Birth"
              id="dateOfBirth"
              register={register}
              type="date"
              placeholder="DD-MM-YYYY"
              className="w-[50%]"
              bg="bg-white"
              required
            />
            <InputBox
              label="Marriage Anniversary"
              id="marriageAnniversary"
              register={register}
              type="date"
              placeholder="DD-MM-YYYY"
              className="w-[50%]"
              bg="bg-white"
              required
            />
          </span>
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

const EditClients = ({ onChange, branch, reFetchData, defaultData }) => {
  const clientId = defaultData._id;
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch: branch._id,
      };
      const res = await axiosInstance.put(`client/update/${clientId}`, payload);
      console.log(res.data);
      toast.success(res.data.message);
      onChange();
      reFetchData();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    reset(defaultData);
  }, [defaultData]);

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[561px]  bg-white  rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Edit Client
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <span className="w-full flex flex-row flex-wrap gap-[22px]">
            <InputBox
              label="First Name"
              id="firstName"
              register={register}
              type="text"
              placeholder="First Name"
              className="w-[50%]"
              bg="bg-white"
              required
            />
            <InputBox
              label="Last Name"
              id="lastName"
              register={register}
              type="text"
              placeholder="Last Name"
              className="w-[50%]"
              bg="bg-white"
              required
            />
          </span>

          <span className="w-full flex flex-row flex-wrap gap-[22px]">
            <InputBox
              label="Email"
              id="email"
              register={register}
              type="email"
              placeholder="Email"
              className="w-[50%]"
              bg="bg-white"
              required
            />
            <InputBox
              label="Mobile"
              id="mobile"
              register={register}
              type="number"
              placeholder="Mobile"
              className="w-[50%]"
              bg="bg-white"
              required
            />
          </span>

          <span className="w-full flex flex-row flex-wrap gap-[22px]">
            <InputBox
              label="Email 2"
              id="secondEmail"
              register={register}
              type="email"
              placeholder="Email 2"
              className="w-[50%]"
              bg="bg-white"
              required
            />
            <InputBox
              label="Mobile 2"
              id="secondMobile"
              register={register}
              type="number"
              placeholder="Mobile 2"
              className="w-[50%]"
              bg="bg-white"
              required
            />
          </span>

          <InputBox
            label="City"
            id="city"
            register={register}
            type="text"
            placeholder="City"
            className="w-[50%]"
            bg="bg-white"
            required
          />
          <InputBox
            label="Address"
            id="address"
            register={register}
            type="text"
            placeholder="Address"
            className="w-[50%]"
            bg="bg-white"
            required
          />

          <span className="w-full flex flex-row flex-wrap gap-[22px]">
            <InputBox
              label="Date of Birth"
              id="dateOfBirth"
              register={register}
              type="date"
              placeholder="DD-MM-YYYY"
              className="w-[50%]"
              bg="bg-white"
              required
            />
            <InputBox
              label="Marriage Anniversary"
              id="marriageAnniversary"
              register={register}
              type="date"
              placeholder="DD-MM-YYYY"
              className="w-[50%]"
              bg="bg-white"
              required
            />
          </span>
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

export { AddClients, EditClients };
