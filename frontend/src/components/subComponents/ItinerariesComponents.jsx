import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../../utils/axiosInstance";
import Button from "../ui/Button";
import InputBox from "../ui/InputBox";
import ModalContainer from "../ui/ModalContainer";
import Selector from "../ui/Selector";
import TextAreaBox from "../ui/TextAreaBox";

const AddItinerary = ({ onChange, branch, queryDetails }) => {
  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { isSubmitting, errors },
  } = useForm();
  const navigate = useNavigate();
  const [destination, setDestinations] = useState([]);

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        adult: Number(data?.adult || 0),
        child: Number(data?.child || 0),
        destination: data?.destination,
        branch: branch._id,
      };

      if (queryDetails && queryDetails?._id) {
        const itineraryRes = await axiosInstance.post(
          "itinerary/create",
          payload,
          {
            params: { state: "initial" },
          }
        );

        if (itineraryRes.data.success) {
          const itineraryId = itineraryRes.data.itinerary?._id;
          const proposalRes = await axiosInstance.post(
            "/query/create/proposals",
            {
              _id: queryDetails._id,
              itineraryId: itineraryId,
            }
          );

          if (proposalRes.data.success) {
            toast.success("Proposal Itinerary Created Successfully");
            navigate(
              `/proposal-build/${proposalRes.data.proposalId}/${queryDetails._id}`
            );
          }
        }
      } else {
        const res = await axiosInstance.post("itinerary/create", payload, {
          params: { state: "initial" },
        });

        if (res.data.success) {
          toast.success("Itinerary Created Successfully");
          navigate(`/itinerary-build/${res.data.itinerary?._id}`);
        }
      }
    } catch (error) {
      console.error(error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    const fetchDestinationDetails = async () => {
      try {
        const res = await axiosInstance.get("admin-settings/destination/get");
        const allDestinations = res?.data?.destinations || [];

        const filterDestinations = allDestinations
          .filter((des) => des?.branch?._id === branch?._id)
          .map((des) => ({
            value: des?.name || "",
            label: des?.name || "",
          }));

        setDestinations(filterDestinations);
      } catch (error) {
        console.error("Error fetching destinations:", error);
      }
    };
    fetchDestinationDetails();
  }, [branch?._id]);
  console.log(queryDetails);
  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Itinerary Setup
          </h1>
          <Button onClick={onChange} type="button">
            X
          </Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <InputBox
            label="Itinerary Name"
            id="itineraryName"
            register={register}
            type="text"
            placeholder="Mumbai to Goa"
            className="!w-full"
            bg="bg-white"
            registerOptions={{ required: "Itinerary Name is required" }}
            errorMessage={errors?.itineraryName?.message}
          />

          <span className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              min={new Date().toISOString().split("T")[0]}
              label="Start Date"
              id="startDate"
              max={watch("endDate")}
              register={register}
              type="date"
              defaultValue={queryDetails?.fromDate}
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Start Date is required" }}
              errorMessage={errors?.startDate?.message}
            />
            <InputBox
              label="End Date"
              id="endDate"
              min={watch("startDate")}
              register={register}
              defaultValue={queryDetails?.toDate}
              type="date"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "End Date is required" }}
              errorMessage={errors?.endDate?.message}
            />
          </span>

          <span className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="Adult"
              id="adult"
              register={register}
              type="number"
              defaultValue={Number(queryDetails?.adult || 0)}
              className="w-full"
              bg="bg-white"
              registerOptions={{
                required: "Adult count is required",
                valueAsNumber: true,
                min: { value: 0, message: "Cannot be negative" },
              }}
              errorMessage={errors?.adult?.message}
            />
            <InputBox
              label="Child"
              id="child"
              register={register}
              type="number"
              defaultValue={Number(queryDetails?.child || 0)}
              className="w-full"
              bg="bg-white"
              registerOptions={{
                required: "Child count is required",
                valueAsNumber: true,
                min: { value: 0, message: "Cannot be negative" },
              }}
              errorMessage={errors?.child?.message}
            />
          </span>

          <Selector
            id="destination"
            label="Destination"
            control={control}
            options={destination}
            defaultValue={queryDetails?.destination}
            errorMessage={errors?.destination?.message}
            required
          />

          <TextAreaBox
            label="Notes"
            id="notes"
            register={register}
            type="text"
            placeholder="Add a note..."
            className="w-full"
            bg="bg-white"
          />
        </div>

        <div className="flex justify-end w-full gap-[10px]">
          <Button
            onClick={onChange}
            className="border-1 border-border-color !w-[50%] justify-center"
            type="button"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={isSubmitting}
            className="bg-primary text-center text-white !w-[50%] justify-center"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

export { AddItinerary };
