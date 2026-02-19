import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { RiDeleteBinFill } from "react-icons/ri";
import { toast } from "react-toastify";
import { alertIcon } from "../../../assets/customIcons";
import axiosInstance from "../../../utils/axiosInstance";
import Button from "../../ui/Button";
import InputBox from "../../ui/InputBox";
import ModalContainer from "../../ui/ModalContainer";
import Selector from "../../ui/Selector";
import TextAreaBox from "../../ui/TextAreaBox";
import CountryCodeSelector from "../../majorComponent/CountryCodeSelector";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const AddQuery = ({ onChange, branch, reFetchData = () => { } }) => {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    watch,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      adult: 0,
      child: 0,
      infant: 0,
    },
  });

  const [countryCode, setCountryCode] = useState("+91");

  const selectedFromDate = watch("fromDate");
  const type = watch("type");

  const [leadSourceDetails, setLeadSourceDetails] = useState([]);
  const [destinations, setDestinations] = useState([]);

  const onFormSubmit = async (data) => {
    try {
      const fullMobileNumber = `${countryCode}${data.mobile}`;

      const payload = {
        ...data,
        mobile: fullMobileNumber,
        branch: branch._id,
      };
      const res = await axiosInstance.post("query/create", payload);
      toast.success(res.data.message);
      reFetchData();
      onChange();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    const fetchLeadSource = async () => {
      try {
        const res = await axiosInstance.get(
          `admin-settings/lead-source/get/${branch._id}`
        );
        // Assuming the branch-specific endpoint filters on the backend and returns relevant data
        const allLeadSources = res.data.leadSources;

        const filteredLeadSources = allLeadSources
          .filter((ls) => ls.status === "active")
          .map((ls) => ({ label: ls.name, value: ls._id }));

        setLeadSourceDetails(filteredLeadSources);
      } catch (error) {
        console.error("Error fetching lead sources:", error);
      }
    };

    const fetchDestinationDetails = async () => {
      try {
        const res = await axiosInstance.get(
          `admin-settings/destination/get/${branch._id}`
        );
        const allDestinations = res?.data?.destinations || [];

        const filterDestinations = allDestinations.map((des) => ({
          label: des?.name || "",
          value: des?.name || "",
        }));

        setDestinations(filterDestinations);
      } catch (error) {
        console.error("Error fetching destinations:", error);
      }
    };
    if (branch?._id) {
      fetchLeadSource();
      fetchDestinationDetails();
    }
  }, [branch]);

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[30px] max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200"
      >
        <div className="flex flex-row justify-between items-center sticky top-0 bg-white z-10 pb-2 border-b border-gray-100">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Add Query
          </h1>
          <Button onClick={onChange} type="button" className="!w-auto px-4">
            X
          </Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <Selector
            control={control}
            id={"type"}
            label="Type*"
            register={register}
            setValue={setValue}
            options={[
              { label: "Client", value: "client" },
              { label: "Agent", value: "agent" },
              { label: "Corporate", value: "corporate" },
            ]}
            className={"!w-full"}
            required
          />

          {(type === "agent" || type === "corporate") && (
            <div className="w-full flex flex-row gap-[22px]">
              <InputBox
                label="GST"
                id="gst"
                register={register}
                type="text"
                placeholder="Enter GST Number"
                className="w-full"
                bg="bg-white"
              />
              <InputBox
                label="Company"
                id="companyName"
                register={register}
                type="text"
                placeholder="Enter Company Name"
                className="w-full"
                bg="bg-white"
              />
            </div>
          )}

          <div className="w-full flex flex-row gap-[22px] justify-between">
            <div className="w-full flex flex-col gap-1">
              <label className="text-sm font-medium text-text-secondary font-outfit">
                Phone*
              </label>
              <div className="flex flex-row gap-2">
                <CountryCodeSelector
                  watch={() => countryCode}
                  setValue={(name, value) => setCountryCode(value)}
                  name="countryCode"
                  className="pt-1"
                />

                <InputBox
                  label="Mobile No"
                  id="mobile"
                  register={register}
                  type="text"
                  className="w-full"
                  bg="bg-white"
                  placeholder="Mobile Number"
                  registerOptions={{
                    required: "Phone no is required",
                    pattern: {
                      value: /^[0-9]{10,15}$/,
                      message: "Invalid phone number",
                    },
                  }}
                  errorMessage={errors?.mobile?.message}
                />

                <InputBox
                  label="Email"
                  id="email"
                  register={register}
                  type="email"
                  className="w-full"
                  bg="bg-white"
                  registerOptions={{
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  }}
                  errorMessage={errors?.email?.message}
                />
              </div>
            </div>
          </div>

          {/* NAME ROW */}
          <div className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="First Name"
              id="firstName"
              register={register}
              type="text"
              placeholder="John"
              className="w-full"
              bg="bg-white"
              registerOptions={{
                required: "First name is required",
              }}
              errorMessage={errors?.firstName?.message}
            />
            <InputBox
              label="Last Name"
              id="lastName"
              register={register}
              type="text"
              placeholder="Doe"
              className="w-full"
              bg="bg-white"
              registerOptions={{
                required: "Last name is required",
              }}
              errorMessage={errors?.lastName?.message}
            />
          </div>

          <Selector
            control={control}
            label="Destination*"
            id="destination"
            register={register}
            setValue={setValue}
            options={destinations}
            className={"!w-full"}
            required
          />

          <InputBox
            label="Current City"
            id="city"
            register={register}
            type="text"
            className="w-full"
            bg="bg-white"
            registerOptions={{
              required: "Current city is required",
            }}
            errorMessage={errors?.city?.message}
          />

          {/* DATES ROW */}
          <div className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="From"
              id="fromDate"
              register={register}
              type="date"
              className="w-full"
              bg="bg-white"
              min={new Date().toISOString().split("T")[0]}
              registerOptions={{
                required: "From date is required",
              }}
              errorMessage={errors?.fromDate?.message}
            />

            <InputBox
              label="To"
              id="toDate"
              register={register}
              type="date"
              className="w-full"
              bg="bg-white"
              min={selectedFromDate}
              registerOptions={{
                required: "To date is required",
              }}
              errorMessage={errors?.toDate?.message}
            />
          </div>

          {/* PASSENGERS ROW */}
          <div className="w-full flex flex-row justify-between gap-[22px] flex-wrap">
            <InputBox
              label="Adult"
              id="adult"
              register={register}
              registerOptions={{
                valueAsNumber: true,
                required: "Number of adults is required",
                min: { value: 1, message: "At least 1 adult required" },
              }}
              type="number"
              className="!w-[100px]"
              bg="bg-white"
              errorMessage={errors?.adult?.message}
            />
            <InputBox
              label="Child"
              id="child"
              register={register}
              registerOptions={{ valueAsNumber: true }}
              type="number"
              className="!w-[100px]"
              bg="bg-white"
            />
            <InputBox
              label="Infant"
              id="infant"
              register={register}
              registerOptions={{ valueAsNumber: true }}
              type="number"
              className="!w-[100px]"
              bg="bg-white"
            />
          </div>

          {/* LEAD SOURCE & PRIORITY */}
          <div className="w-full flex flex-row justify-between gap-[22px] flex-wrap">
            <Selector
              control={control}
              id={"leadSource"}
              label="Lead Source*"
              register={register}
              setValue={setValue}
              options={leadSourceDetails}
              className={"!w-full"}
              required
            />
            <Selector
              control={control}
              id={"priority"}
              label="Priority*"
              register={register}
              setValue={setValue}
              options={[
                { label: "General Query", value: "general" },
                { label: "Hot Query", value: "hot" },
              ]}
              className={"!w-full"}
              required
            />
          </div>

          <Selector
            control={control}
            id={"service"}
            label="Select Service*"
            register={register}
            setValue={setValue}
            options={[
              { label: "Full Package", value: "fullPackage" },
              { label: "Activities Only", value: "activities" },
              { label: "Transportation Only", value: "transportation" },
              { label: "Insurance/Visa Only", value: "insurance" },
              { label: "Meal Only", value: "meal" },
              { label: "Flight Only", value: "flight" },
            ]}
            className={"!w-full"}
            required
          />

          <TextAreaBox
            label="Remark"
            id="remark"
            register={register}
            type="text"
            placeholder="Remark"
            className="w-full"
            bg="bg-white"
          />
        </div>

        <div className="flex justify-end w-full gap-[10px] mt-4">
          <Button
            onClick={onChange}
            type="button"
            className="border border-border-color !w-[50%] justify-center hover:bg-gray-50"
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

const EditQuery = ({
  onChange,
  branch,
  reFetchData = () => { },
  defaultData,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { isSubmitting, errors },
  } = useForm();
  const [countryCode, setCountryCode] = useState("+91");
  const [destinations, setDestinations] = useState([]);

  const [deleteQuery, setDeleteQuery] = useState(false);

  const onFormSubmit = async (data) => {
    try {
      const fullMobileNumber = `${countryCode}${data.mobile}`;
      const payload = {
        ...data,
        mobile: fullMobileNumber,
        branch: branch._id,
      };
      const res = await axiosInstance.put(
        `query/update/${defaultData?._id}`,
        payload
      );
      toast.success(res.data.message);
      reFetchData();
      onChange();
    } catch (error) {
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
        const allDestinations = res?.data?.destinations || 0;

        const filterDestinations = allDestinations
          .filter((des) => des?.branch?._id === branch?._id)
          .map((des) => ({ label: des?.name || "", value: des?.name || "" }));
        setDestinations(filterDestinations);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchDestinationDetails();
  }, [branch?._id]);

  useEffect(() => {
    reset({
      ...defaultData,
    });
  }, [defaultData, reset]);

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[570px]  bg-white  rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Edit Query
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <Selector
            control={control}
            id={"type"}
            label="Type"
            register={register}
            setValue={setValue}
            options={[{ label: defaultData?.type, value: defaultData?.type }]}
            className={"!w-full  "}
            required
          />

          <InputBox
            label="GST"
            id="gst"
            register={register}
            type="text"
            placeholder="Enter GST Number"
            className="w-full"
            bg="bg-white"
          />

          <div className="w-full flex flex-row gap-[22px]">
            {(defaultData?.type === "agent" ||
              defaultData?.type === "corporate") && (
                <>
                  <InputBox
                    label="Company"
                    id="companyName"
                    register={register}
                    type="text"
                    placeholder="Enter Company Name"
                    className="w-full"
                    bg="bg-white"
                    required
                  />
                </>
              )}
          </div>

          <div className="w-full flex flex-row gap-[22px] justify-between">
            <div className="w-full flex flex-col gap-1">
              <div className="flex flex-row gap-2">
                <CountryCodeSelector
                  watch={() => countryCode}
                  setValue={(name, value) => setCountryCode(value)}
                  name="countryCode"
                  className="pt-1"
                />

                <InputBox
                  label="Mobile No"
                  id="mobile"
                  register={register}
                  type="text"
                  className="w-full"
                  bg="bg-white"
                  placeholder="Mobile Number"
                  registerOptions={{
                    required: "Phone no is required",
                    pattern: {
                      value: /^[0-9]{10,15}$/,
                      message: "Invalid phone number",
                    },
                  }}
                  errorMessage={errors?.mobile?.message}
                />

                <InputBox
                  label="Email"
                  id="email"
                  register={register}
                  type="email"
                  className="w-full"
                  bg="bg-white"
                  registerOptions={{
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  }}
                  errorMessage={errors?.email?.message}
                />
              </div>
            </div>
          </div>

          <div className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="First Name"
              id="firstName"
              register={register}
              type="text"
              placeholder="John"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "First name is required" }}
              errorMessage={errors?.firstName?.message}
            />
            <InputBox
              label="Last Name"
              id="lastName"
              register={register}
              type="text"
              placeholder="Gupta"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Last name is required" }}
              errorMessage={errors?.lastName?.message}
            />
          </div>

          <Selector
            control={control}
            label="Destination"
            id="destination"
            register={register}
            setValue={setValue}
            options={destinations}
            className={"!w-full  "}
            required
          />
          <InputBox
            label="Current City"
            id="city"
            register={register}
            type="text"
            placeholder="City"
            className="w-full"
            bg="bg-white"
            registerOptions={{ required: "Current city is required" }}
            errorMessage={errors?.city?.message}
          />

          <span className="w-full flex flex-row justify-between gap-[22px] flex-wrap">
            <InputBox
              label="Adult"
              id="adult"
              register={register}
              registerOptions={{
                valueAsNumber: true,
                required: "Number of adults is required",
              }}
              errorMessage={errors?.adult?.message}
              type="number"
              className="!w-[100px]"
              bg="bg-white"
            />
            <InputBox
              label="Child"
              id="child"
              register={register}
              registerOptions={{ valueAsNumber: true }}
              type="number"
              className="!w-[100px]"
              bg="bg-white"
            />
            <InputBox
              label="Infant"
              id="infant"
              register={register}
              registerOptions={{ valueAsNumber: true }}
              type="number"
              className="!w-[100px]"
              bg="bg-white"
            />
          </span>
          <Selector
            control={control}
            id={"service"}
            label="Select Service"
            register={register}
            setValue={setValue}
            options={[
              { label: "Full Package", value: "fullPackage" },
              { label: "Activities Only", value: "activities" },
              { label: "Transportation Only", value: "transportation" },
              { label: "Insurance/Visa Only", value: "insurance" },
              { label: "Meal Only", value: "meal" },
              { label: "Flight Only", value: "flight" },
            ]}
            className={"!w-full  "}
            required
          />

          <TextAreaBox
            label="Remark"
            id="remark"
            register={register}
            type="text"
            placeholder="Remark"
            className="w-full"
            bg="bg-white"
          />
        </div>

        <div className="flex  w-full gap-[10px]">
          <div className="flex flex-row gap-[10px] w-[50%]">
            <Button
              onClick={() => setDeleteQuery(true)}
              className="!bg-[#FED7D5] "
            >
              <RiDeleteBinFill />
              Delete
            </Button>
          </div>
          <div className="flex flex-row gap-[10px] w-[50%]">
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
        </div>
      </form>

      {deleteQuery && (
        <DeleteQuery
          onChange={() => setDeleteQuery(false)}
          closeEdit={() => onChange()}
          queryId={defaultData?._id}
          reFetchData={reFetchData}
        />
      )}
    </ModalContainer>
  );
};

const DeleteQuery = ({
  queryId,
  onChange,
  reFetchData = () => { },
  closeEdit,
}) => {
  const userType = useSelector((state) => state.auth.user.userType);
  const navigate = useNavigate();
  const handleDelete = async () => {
    try {
      const res = await axiosInstance.delete(`query/delete/${queryId}`);
      toast.success(res.data.message);
      onChange();
      closeEdit();
      navigate("/queries", { replace: true });
      // reFetchData();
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
      <div className="w-[561px]  bg-white  rounded-[40px] p-[20px] flex flex-col gap-[20px]">
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Alert
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[10px] w-full justify-center items-center">
          <img src={alertIcon} alt="Alert Img" />
          <h1 className="font-outfit font-medium text-[30px] text-text-primary text-center">
            You are about to Delete an Query
          </h1>
          <h3 className="font-outfit font-normal text-[21px] text-text-secondary text-center">
            This action cannot be undone
          </h3>
        </div>
        {(userType === "admin" || userType === "manager") && (
          <div className="flex justify-center w-full gap-[10px]">
            <Button
              onClick={() => handleDelete()}
              className="bg-red-500 text-center text-white !w-[50%]  justify-center"
            >
              Delete Query
            </Button>
          </div>
        )}
      </div>
    </ModalContainer>
  );
};

export { AddQuery, EditQuery };
