import { useForm } from "react-hook-form";
import Button from "../../ui/Button";
import InputBox from "../../ui/InputBox";
import { toast } from "react-toastify";

const EditAccommodationPrice = ({
  defaultData = {},
  updateAccommodationPrice,
  onClose,
  onSubmitSuccess,
}) => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      single: defaultData.price?.single || 0,
      double: defaultData.price?.double || 0,
      triple: defaultData.price?.triple || 0,
      quad: defaultData.price?.quad || 0,
      cwb: defaultData.price?.cwb || 0,
      cnb: defaultData.price?.cnb || 0,
      markup: defaultData.markup || 0,
    },
  });

  const watchAll = watch();

  const calculatePreview = () => {
    const net =
      (Number(watchAll.single) || 0) * (Number(defaultData.single) || 0) +
      (Number(watchAll.double) || 0) * (Number(defaultData.double) || 0) +
      (Number(watchAll.triple) || 0) * (Number(defaultData.triple) || 0) +
      (Number(watchAll.quad) || 0) * (Number(defaultData.quad) || 0) +
      (Number(watchAll.cwb) || 0) * (Number(defaultData.cwb) || 0) +
      (Number(watchAll.cnb) || 0) * (Number(defaultData.cnb) || 0);
    const gross = net + (net * (Number(watchAll.markup) || 0)) / 100;
    return { net, gross };
  };

  const { net, gross } = calculatePreview();

  const onFormSubmit = async (data) => {
    const numData = Object.fromEntries(
      Object.entries(data).map(([k, v]) => [k, Number(v) || 0])
    );

    const payload = {
      data: { ...numData },
      markup: numData.markup,
      day: defaultData.day,
    };

    const { data: res } = await updateAccommodationPrice(
      defaultData._id,
      payload
    );
    if (!res.success) {
      toast.error("Accommodation price updation failed !");
      return;
    }
    toast.success(res.message);
    onSubmitSuccess();
    onClose();
  };

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[40px]"
    >
      <div className="flex justify-between items-center">
        <h1 className="font-outfit font-bold text-[28px] text-text-primary">
          Edit Accommodation Pricing
        </h1>
        <Button type="button" onClick={onClose}>
          X
        </Button>
      </div>

      <div className="flex flex-col gap-[22px]">
        <InputBox
          id="single"
          label="Single Room Cost*"
          register={register}
          type="number"
          placeholder="Enter Single Room Cost"
          className="w-full !flex-row !flex items-center"
          bg="bg-white"
          required
        >
          X{defaultData.single || 0}
        </InputBox>
        <InputBox
          id="double"
          label="Per Double Room Cost*"
          register={register}
          type="number"
          placeholder="Enter Double Room Cost"
          className="w-full !flex-row !flex items-center"
          bg="bg-white"
          required
        >
          X{defaultData.double || 0}
        </InputBox>
        <InputBox
          id="triple"
          label="Per Triple Room Cost*"
          register={register}
          type="number"
          placeholder="Enter Triple Room Cost"
          className="w-full !flex-row !flex items-center"
          bg="bg-white"
          required
        >
          X{defaultData.triple || 0}
        </InputBox>
        <InputBox
          id="quad"
          label="Per Quad Room Cost*"
          register={register}
          type="number"
          placeholder="Enter Quad Room Cost"
          className="w-full !flex-row !flex items-center"
          bg="bg-white"
          required
        >
          X{defaultData.quad || 0}
        </InputBox>
        <InputBox
          id="cwb"
          label="CWB Room Cost*"
          register={register}
          type="number"
          placeholder="Enter CWB Room Cost"
          className="w-full !flex-row !flex items-center"
          bg="bg-white"
          required
        >
          X{defaultData.cwb || 0}
        </InputBox>
        <InputBox
          id="cnb"
          label="CNB Room Cost*"
          register={register}
          type="number"
          placeholder="Enter CNB Room Cost"
          className="w-full !flex-row !flex items-center"
          bg="bg-white"
          required
        >
          X{defaultData.cnb || 0}
        </InputBox>
        <InputBox
          id="markup"
          label="Markup %*"
          register={register}
          type="number"
          placeholder="Enter Markup %"
          className="w-full"
          bg="bg-white"
          required
        />
      </div>

      <div className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1 text-sm text-gray-700">
        <p>
          <b>Net:</b> ₹{net.toFixed(2)}
        </p>
        <p>
          <b>Gross:</b> ₹{gross.toFixed(2)}
        </p>
      </div>

      <div className="flex justify-end gap-[10px]">
        <Button
          type="button"
          onClick={onClose}
          className="border-1 border-border-color !w-[50%] justify-center"
        >
          Cancel
        </Button>
        <Button
          loading={isSubmitting}
          type="submit"
          className="bg-primary text-white !w-[50%] justify-center"
        >
          Save
        </Button>
      </div>
    </form>
  );
};

export default EditAccommodationPrice;
