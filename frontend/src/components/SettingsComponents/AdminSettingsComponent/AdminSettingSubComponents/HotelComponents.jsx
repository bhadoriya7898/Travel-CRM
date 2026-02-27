import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import TableLayout from "../../../../layout/TableLayout";
import axiosInstance from "../../../../utils/axiosInstance";
import ActiveToggleButton from "../../../ui/ActiveToggleButton";
import Button from "../../../ui/Button";
import FileDropper from "../../../ui/FilesDropper";
import InputBox from "../../../ui/InputBox";
import ModalContainer from "../../../ui/ModalContainer";
import Selector from "../../../ui/Selector";
import TextAreaBox from "../../../ui/TextAreaBox";
import useBranchDestinations from "../../../../features/itinerary/hooks/useBranchDestinations";

const AddHotel = ({ onChange, branch, fetchHotelDetails }) => {
  const destinationOptions = useBranchDestinations(branch);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      branch: "",
      name: "",
      category: "",
      destination: "",
      hotelDetails: "",
      contactPerson: "",
      email: "",
      mobile: "",
      image: "",
      status: "inactive",
    },
  });

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch: branch,
      };
      const res = await axiosInstance.post(
        "admin-settings/hotel/create",
        payload,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      console.log(res);
      fetchHotelDetails();
      onChange();
    } catch (error) {
      console.error("Error creating Hotel:", error);
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px] min-w-0"
      >
        <div className="flex flex-row justify-between items-center min-w-0">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Add Hotel
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full min-w-0">
          <span className="w-full flex flex-row gap-[22px] min-w-0">
            <InputBox
              id="name"
              label="Hotel Name"
              register={register}
              type="text"
              placeholder="Indore"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Hotel name is required" }}
              errorMessage={errors.name?.message}
            />
            <Selector
              control={control}
              id="category"
              label="Category"
              register={register}
              setValue={setValue}
              options={[
                { label: "1", value: 1 },
                { label: "2", value: 2 },
                { label: "3", value: 3 },
                { label: "4", value: 4 },
                { label: "5", value: 5 },
              ]}
              className={" !w-full"}
              required
            />
          </span>

          <Selector
            control={control}
            id="destination"
            label="Destination"
            options={destinationOptions}
            setValue={setValue}
            register={register}
            className="w-full"
            required
          />


          <TextAreaBox
            label="Hotel Details"
            id="hotelDetails"
            register={register}
            type="text"
            placeholder="Details.."
            className="w-full"
            bg="bg-white"
          />

          <InputBox
            label="Contact Person"
            id="contactPerson"
            register={register}
            type="text"
            placeholder="Mohit"
            className="w-full"
            bg="bg-white"
            registerOptions={{ required: "Contact person is required" }}
            errorMessage={errors.contactPerson?.message}
          />

          <span className="w-full flex flex-row gap-[22px] min-w-0">
            <InputBox
              label="Email"
              id="email"
              register={register}
              type="email"
              placeholder="info@unicorntech.com"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Email is required" }}
              errorMessage={errors.email?.message}
            />
            <InputBox
              label="Phone"
              id="mobile"
              register={register}
              type="number"
              placeholder="+91 6265214652"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Mobile number is required" }}
              errorMessage={errors.mobile?.message}
            />
          </span>

          <FileDropper
            setValue={setValue}
            register={register}
            name="image"
            multiple={false}
            accept="image/"
          />

          <ActiveToggleButton
            className="w-full"
            id={"status"}
            register={register}
            control={control}
          />
        </div>

        <div className="flex justify-end w-full gap-[10px] min-w-0">
          <Button
            type="button"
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

const EditHotel = ({ onChange, data, branch, fetchHotelDetails }) => {
  const destinationOptions = useBranchDestinations(branch);

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      branch: "",
      name: "",
      category: "",
      destination: "",
      hotelDetails: "",
      contactPerson: "",
      email: "",
      mobile: "",
      image: "",
      status: "inactive",
    },
  });
  useEffect(() => {
    if (data && destinationOptions.length > 0) {
      const selected = destinationOptions.find(
        (opt) => opt.value === data.destination
      );

      reset({
        ...data,
        destination: selected || null,
      });
    }
  }, [data, destinationOptions, reset]);


  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch: branch,
      };
      const res = await axiosInstance.put(
        "admin-settings/hotel/update",
        payload,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      toast.success(res.data.message);
      fetchHotelDetails();
      onChange();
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
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px] min-w-0"
      >
        <div className="flex flex-row justify-between items-center min-w-0">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Edit Hotel
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full min-w-0">
          <span className="w-full flex flex-row gap-[22px] justify-between min-w-0">
            <InputBox
              id="name"
              label="Hotel Name"
              register={register}
              type="text"
              placeholder="Indore"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Hotel name is required" }}
              errorMessage={errors.name?.message}
            />
            <Selector
              control={control}
              id="category"
              defaultValue={data.category}
              label="Category"
              register={register}
              setValue={setValue}
              options={[
                { label: "1", value: 1 },
                { label: "2", value: 2 },
                { label: "3", value: 3 },
                { label: "4", value: 4 },
                { label: "5", value: 5 },
              ]}
              className={" !w-full"}
              required
            />
          </span>

          <Selector
            control={control}
            id="destination"
            label="Destination"
            options={destinationOptions}
            setValue={setValue}
            register={register}
            className="w-full"
            required
          />


          <TextAreaBox
            label="Hotel Details"
            id="hotelDetails"
            register={register}
            type="text"
            placeholder="Details.."
            className="w-full"
            bg="bg-white"
          />

          <InputBox
            label="Contact Person"
            id="contactPerson"
            register={register}
            type="text"
            placeholder="Mohit"
            className="w-full"
            bg="bg-white"
            registerOptions={{ required: "Contact person is required" }}
            errorMessage={errors.contactPerson?.message}
          />

          <span className="w-full flex flex-row gap-[22px] justify-between min-w-0">
            <InputBox
              label="Email"
              id="email"
              register={register}
              type="email"
              placeholder="info@unicorntech.com"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Email is required" }}
              errorMessage={errors.email?.message}
            />
            <InputBox
              label="Phone"
              id="mobile"
              register={register}
              type="number"
              placeholder="+91 6265214652"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Mobile number is required" }}
              errorMessage={errors.mobile?.message}
            />
          </span>

          <FileDropper
            setValue={setValue}
            register={register}
            name="image"
            multiple={false}
            accept="image/"
          />

          <ActiveToggleButton
            className="w-full"
            id={"status"}
            register={register}
            control={control}
          />
        </div>

        <div className="flex justify-end w-full gap-[10px] min-w-0">
          <Button
            type="button"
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

const UpdateHotelPrice = ({ onChange, data, branch, fetchHotelDetails }) => {
  const hotelId = data._id;
  const [roomTypeOptions, setRoomTypeOptions] = useState([]);
  const [mealPlanOptions, setMealPlanOptions] = useState([]);
  const [editPriceData, setEditPriceData] = useState();
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      id: null,
      fromDate: "",
      toDate: "",
      roomType: "",
      mealPlan: "",
      single: 0,
      double: 0,
      triple: 0,
      quad: 0,
      cwb: 0,
      cnb: 0,
    },
    mode: "onChange",
    reValidateMode: "onChange",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: roomTypesData } = await axiosInstance.get(
          "/admin-settings/room-type/get"
        );
        if (!roomTypesData.success) {
          toast.error("Failed to get room types");
          return;
        }
        console.log(roomTypesData);
        if (roomTypesData?.roomTypes?.length > 0) {
          const filteredRoomTypes = roomTypesData.roomTypes.filter(
            (rt) => rt.branch._id === branch
          );
          setRoomTypeOptions(
            filteredRoomTypes.map((rt) => ({ label: rt.name, value: rt._id }))
          );
        }
        const { data: mealPlansData } = await axiosInstance.get(
          "/admin-settings/meal-plan/get"
        );
        if (!mealPlansData.success) {
          toast.error("Failed to get meal plans");
          return;
        }
        if (mealPlansData?.mealPlans?.length > 0) {
          const filteredMealPlans = mealPlansData.mealPlans.filter(
            (mp) => mp.branch._id === branch
          );
          setMealPlanOptions(
            filteredMealPlans.map((mp) => ({ label: mp.name, value: mp._id }))
          );
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Failed to get data");
      }
    };
    fetchData();
  }, [branch]);

  const handleEdit = (row) => {
    setEditPriceData(row);
    reset({
      ...row,
      single: Number(row.single),
      double: Number(row.double),
      triple: Number(row.triple),
      quad: Number(row.quad),
      roomType: row.roomType._id.toString(),
      mealPlan: row.mealPlan._id.toString(),
      cwb: Number(row.cwb),
      cnb: Number(row.cnb),
      fromDate: row.fromDate,
      toDate: row.toDate,
      id: row.id,
    });
    setValue("roomType", row.roomType._id.toString());
    setValue("mealPlan", row.mealPlan._id.toString());
  };

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        single: Number(data.single),
        double: Number(data.double),
        triple: Number(data.triple),
        quad: Number(data.quad),
      };
      const res = await axiosInstance.put(
        `admin-settings/hotel/update/${hotelId}`,
        payload
      );

      toast.success(res.data.message);

      fetchHotelDetails();
      onChange();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  const tbColumns = [
    { key: "fromDate", label: "From" },
    { key: "toDate", label: "To" },
    { key: "roomType", label: "Room Type" },
    { key: "mealPlan", label: "Meal Plan" },
    { key: "single", label: "Single" },
    { key: "double", label: "Double" },
    { key: "triple", label: "Triple" },
    { key: "quad", label: "Quad" },
    { key: "cwb", label: "CWB" },
    { key: "cnb", label: "CNB" },
    { key: "Edit", label: "Edit" },
  ];

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="bg-white rounded-[40px] p-[20px] flex flex-col flex-wrap gap-[59px] min-w-0"
      >
        <div className="flex flex-row justify-between items-center min-w-0">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Update Price
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>
        <div className="flex flex-col gap-[22px] w-full min-w-0">
          <h1 className="text-[24px] font-medium text-text-primary">
            {data.name}
          </h1>
          <span className="w-full flex flex-row flex-wrap gap-[22px] min-w-0">
            <InputBox
              id={"fromDate"}
              label={"From Date"}
              register={register}
              type="date"
              placeholder="--"
              className={""}
              bg={""}
              registerOptions={{ required: "From Date is required" }}
              errorMessage={errors.fromDate?.message}
            />
            <InputBox
              id={"toDate"}
              label={"To Date"}
              register={register}
              type="date"
              placeholder="--"
              registerOptions={{ required: "To date  is required" }}
              errorMessage={errors.toDate?.message}
            />
            <Selector
              control={control}
              id={"roomType"}
              label="Room Type"
              register={register}
              setValue={setValue}
              options={roomTypeOptions}
              className={"!w-full"}
            />
            <Selector
              control={control}
              id={"mealPlan"}
              label="Meal Plan"
              register={register}
              setValue={setValue}
              options={mealPlanOptions}
              className={" !w-full"}
            />
            <InputBox
              id="single"
              label="Single"
              register={register}
              registerOptions={{
                required: "Single price is required",
                min: {
                  value: 0,
                  message: "Cannot be negative",
                },
                valueAsNumber: true,
              }}
              errorMessage={errors.single?.message}
              type="number"
              className=""
              bg="bg-white"
            />
            <InputBox
              id="double"
              label="Double"
              register={register}
              registerOptions={{
                required: "Double price is required",
                min: {
                  value: 0,
                  message: "Cannot be negative",
                },
                valueAsNumber: true,
              }}
              errorMessage={errors.double?.message}
              type="number"
              className=""
              bg="bg-white"
            />
            <InputBox
              id="triple"
              label="Triple"
              register={register}
              registerOptions={{
                required: "Triple price is required",
                min: {
                  value: 0,
                  message: "Cannot be negative",
                },
                valueAsNumber: true,
              }}
              errorMessage={errors.triple?.message}
              type="number"
              className=""
              bg="bg-white"
            />
            <InputBox
              id="quad"
              label="Quad"
              register={register}
              registerOptions={{
                required: "Quad price is required",
                min: {
                  value: 0,
                  message: "Cannot be negative",
                },
                valueAsNumber: true,
              }}
              errorMessage={errors.quad?.message}
              type="number"
              className=""
              bg="bg-white"
            />
            <InputBox
              id="cwb"
              label="CWB"
              register={register}
              registerOptions={{
                required: "CWB price is required",
                min: {
                  value: 0,
                  message: "Cannot be negative",
                },
                valueAsNumber: true,
              }}
              errorMessage={errors.cwb?.message}
              type="number"
              className=""
              bg="bg-white"
            />
            <InputBox
              id="cnb"
              label="CNB"
              register={register}
              registerOptions={{
                required: "CNB price is required",
                min: {
                  value: 0,
                  message: "Cannot be negative",
                },
                valueAsNumber: true,
              }}
              errorMessage={errors.cnb?.message}
              type="number"
              className=""
              bg="bg-white"
            />
            <Button type="submit" className="bg-primary text-white">
              {editPriceData ? "Save" : "Add"}
            </Button>
            {editPriceData && (
              <Button
                onClick={() => {
                  setEditPriceData(null);
                  reset({
                    id: null,
                    fromDate: "",
                    toDate: "",
                    roomType: "",
                    mealPlan: "",
                    single: 0,
                    double: 0,
                    triple: 0,
                    quad: 0,
                    cwb: 0,
                    cnb: 0,
                  });
                }}
                type="button"
              >
                Reset
              </Button>
            )}
          </span>
        </div>
        <div className="flex flex-wrap w-full gap-[10px] min-w-0">
          <TableLayout columns={tbColumns} variant="modern" className="w-full">
            {data?.price?.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-gray-50 transition-colors duration-200"
              >
                {tbColumns.map((col) => (
                  <td
                    key={col.key}
                    className="px-6 py-4 text-sm text-text-primary text-center align-middle whitespace-nowrap first:text-left last:text-right"
                  >
                    {col.key === "Edit" ? (
                      <div className="flex justify-center items-center w-full h-full min-w-0">
                        <Button type="button" onClick={() => handleEdit(row)}>
                          Edit
                        </Button>
                      </div>
                    ) : col.key === "roomType" ? (
                      <span>{row?.roomType?.name || "-"}</span>
                    ) : col.key === "mealPlan" ? (
                      <span>{row?.mealPlan?.name || "-"}</span>
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </TableLayout>
        </div>
      </form>
    </ModalContainer>
  );
};

export { AddHotel, EditHotel, UpdateHotelPrice };
