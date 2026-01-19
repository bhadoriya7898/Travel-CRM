import { toast } from "react-toastify";
import axiosInstance from "../../../../utils/axiosInstance";
import { useForm } from "react-hook-form";
import ModalContainer from "../../../../components/ui/ModalContainer";
import Button from "../../../../components/ui/Button";
import InputBox from "../../../../components/ui/InputBox";

const SendPaymentPlanToMail = ({
  onChange,
  queryDetails,
  refetchQueryDetails,
  selectedBilling,
}) => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm();

  const onFormSubmited = async (data) => {
    const payload = {
      ...data,
      _id: queryDetails?._id,
      billingId: selectedBilling?._id,
    };

    try {
      const res = await axiosInstance.post(`payments/create`, payload);
      toast.success(res.data.message);
      onChange();
      refetchQueryDetails();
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
      <div className="flex flex-col gap-[20px] bg-white p-[20px] rounded-[20px]">
        <span className="flex flex-row justify-between items-center gap-[40px]">
          <h1 className="text-[24px] font-semibold  ">
            Send Payment Plan To Mail{" "}
          </h1>
          <Button onClick={() => onChange()}>X</Button>
        </span>

        <form
          onSubmit={handleSubmit(onFormSubmited)}
          className="flex flex-col gap-[25px]"
        >
          <InputBox
            label="To"
            id="to"
            register={register}
            type="email"
            defaultValue={queryDetails?.email}
            className="w-full"
            bg="bg-white"
            registerOptions={{ required: "Email is required !" }}
            errorMessage={errors?.message?.to}
          />

          <InputBox
            label="CC"
            id="cc"
            register={register}
            type="email"
            placeholder=""
            className="w-full"
            bg="bg-white"
            multiple
          />

          <div className="flex justify-end">
            <Button
              loading={isSubmitting}
              className="bg-primary text-white"
              type="submit"
            >
              Send
            </Button>
          </div>
        </form>
      </div>
    </ModalContainer>
  );
};

export default SendPaymentPlanToMail;
