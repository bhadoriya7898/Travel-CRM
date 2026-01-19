import { useForm } from "react-hook-form";
import axiosInstance from "../../../../utils/axiosInstance";
import { toast } from "react-toastify";
import ModalContainer from "../../../../components/ui/ModalContainer";
import Button from "../../../../components/ui/Button";
import InputBox from "../../../../components/ui/InputBox";

const SendPaymentLink = ({
  onChange,
  queryDetails,
  refetchQueryDetails,
  selectedBilling,
}) => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const onFormSubmited = async (data) => {
    console.log(data);

    const payload = {
      ...data,
      _id: queryDetails?._id,
      billingId: selectedBilling?._id,
    };

    console.log(payload);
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
          <h1 className="text-[24px] font-semibold  ">Schedule Payment</h1>
          <Button onClick={() => onChange()}>X</Button>
        </span>

        <form
          onSubmit={handleSubmit(onFormSubmited)}
          className="flex flex-col gap-[25px]"
        >
          <InputBox
            label="Mail Send To*"
            id="to"
            register={register}
            type="email"
            placeholder=""
            className="w-full"
            bg="bg-white"
            required
          />

          <InputBox
            label="CC Mails"
            id="cc"
            register={register}
            type="email"
            placeholder=""
            className="w-full"
            bg="bg-white"
            required
            multiple
          />

          <div className="flex justify-end">
            <Button
              loading={isSubmitting}
              className="bg-primary text-white"
              type="submit"
            >
              + Save
            </Button>
          </div>
        </form>
      </div>
    </ModalContainer>
  );
};

export default SendPaymentLink;
