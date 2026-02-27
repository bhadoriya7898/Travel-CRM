import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axiosInstance from "../../utils/axiosInstance";
import ActiveToggleButton from "../ui/ActiveToggleButton";
import BranchSelector from "../ui/BranchSelector";
import Button from "../ui/Button";
import InputBox from "../ui/InputBox";
import ModalContainer from "../ui/ModalContainer";
import Selector from "../ui/Selector";

const InviteTeamMember = ({ onChange, reFetchData, rolesTree }) => {
  const [selectedBranch, setSelectedBranch] = useState();
  const [roles, setRoles] = useState([]);
  const [subRoles, setSubRoles] = useState([]);
  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      role: "",
      branch: "",
      status: "",
      rolePriority: 0,
    },
  });

  const selectedRole = watch("role");

  const queryOption = [
    { label: "Proposal" },
    { label: "Mails" },
    { label: "Task/Followups" },
    { label: "Suppliers Commu" },
    { label: "Post Sales Suppli" },
    { label: "Voucher" },
    { label: "Billing" },
    { label: "Guest Docs" },
    { label: "History" },
  ];

  const otherPermissions = [
    { label: "Itinerary" },
    { label: "Client" },
    { label: "Agent" },
    { label: "Corporate" },
    { label: "Supplier" },
    { label: "Branch" },
    { label: "Report" },
    { label: "Room Type" },
    { label: "Meal Plan" },
    { label: "Hotel" },
    { label: "Transfer" },
    { label: "Show Package Price" },
  ];

  useEffect(() => {
    const formattedRoles =
      selectedBranch?.roles
        ?.filter((role) => role.name !== "Admin")
        ?.map((role) => ({
          label: role.name,
          value: role._id,
        })) || [];
    setRoles(formattedRoles);
    setValue("role", "");
  }, [selectedBranch, setValue]);

  useEffect(() => {
    const filterSubRoles = () => {
      if (!selectedBranch || !selectedRole) return;

      const branchRoles = rolesTree[0].children.find(
        ({ id }) => selectedBranch?._id === id
      );
      console.log(branchRoles);
      const subRoles = branchRoles?.children[0]?.children?.find(
        ({ id }) => id === selectedRole
      );

      const subRolesArr =
        subRoles?.children?.map((role) => ({
          label: role?.name,
          value: role?.id,
        })) || [];

      console.log(subRolesArr);
      setSubRoles(subRolesArr);
    };
    filterSubRoles();
  }, [rolesTree, selectedBranch, selectedRole]);

  const onFormSubmit = async (data) => {
    console.log(data);
    const queryPermissions = queryOption.map((perm) => ({
      name: perm.label,
      view: data?.permissions?.query?.[perm.label]?.view || false,
      add: data?.permissions?.query?.[perm.label]?.edit || false,
      edit: data?.permissions?.query?.[perm.label]?.edit || false,
    }));

    const otherPerms = otherPermissions.map((perm) => ({
      name: perm.label,
      view: data?.permissions?.other?.[perm.label]?.view || false,
      add: data?.permissions?.other?.[perm.label]?.edit || false,
      edit: data?.permissions?.other?.[perm.label]?.edit || false,
    }));

    const modulePermissions = [...queryPermissions, ...otherPerms];
    delete data.permissions;

    const payload = {
      ...data,
      rolePriority: data.rolePriority ? Number(data.rolePriority) || 0 : 0,
      branch: selectedBranch?._id,
      modulePermissions,
    };

    if (payload.subRole) {
      payload.role = payload.subRole;
      delete payload.subRole;
    }
    console.log(payload);

    try {
      const res = await axiosInstance.post("/users/register", payload);
      toast.success(res?.data?.message);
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
        className="w-full max-w-2xl bg-white rounded-2xl p-4 sm:p-6 flex flex-col gap-6 max-h-[90vh] overflow-y-auto"      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Invite Team Member
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        {/* Basic User Info */}
        <div className="flex flex-col gap-4 w-full">
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputBox
              label="First Name"
              id="firstName"
              register={register}
              type="text"
              registerOptions={{ required: "First name is required !" }}
              errorMessage={errors?.firstName?.message}
              placeholder="Enter First Name"
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Last Name"
              id="lastName"
              register={register}
              type="text"
              placeholder="Enter Last Name"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Last name is required !" }}
              errorMessage={errors?.lastName?.message}
            />
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputBox
              label="Email"
              id="email"
              register={register}
              type="email"
              placeholder="Enter Email"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Email is required !" }}
              errorMessage={errors?.email?.message}
            />

            <Selector
              control={control}
              id="role"
              label="Role"
              register={register}
              setValue={setValue}
              options={roles}
              className="w-full"
              required
            />
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            {subRoles.length > 0 && (
              <Selector
                control={control}
                id="subRole"
                label="Sub Role*"
                register={register}
                setValue={setValue}
                options={subRoles}
                className="w-full"
                required
              />
            )}
            <InputBox
              label="Priority No"
              id="rolePriority"
              register={register}
              registerOptions={{ required: "Priority no is required !" }}
              errorMessage={errors?.rolePriority?.message}
              type="number"
              defaultValue={0}
              min={0}
              placeholder="Priority No"
              className="w-full"
              bg="bg-white"
            />
          </div>

          <div className="flex flex-col gap-2 w-full">
            <span className="pl-1 w-auto whitespace-normal text-text-secondary">
              Branch
            </span>
            <BranchSelector
              className="w-full"
              setSelectedBranch={setSelectedBranch}
              selectedBranch={selectedBranch}
            />
          </div>
        </div>

        <div className="w-full">
          <ActiveToggleButton
            className="!w-auto !justify-start gap-4 !p-0"
            id="status"
            register={register}
            control={control}
          />
        </div>

        <div className="flex justify-end w-full">
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-white w-full sm:w-auto sm:min-w-[160px] justify-center"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

const EditTeamMember = ({ onChange, reFetchData, defaultData }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      ...defaultData,
    },
  });

  const onFormSubmit = async (data) => {
    const { firstName, lastName, email, status, resetPassword, rolePriority } =
      data;
    const payload = {
      userId: defaultData?._id,
      firstName,
      lastName,
      email,
      status,
      resetPassword,
      rolePriority,
    };
    console.log(payload);
    try {
      const res = await axiosInstance.put("/users/update", payload);
      toast.success(res?.data?.message);
      onChange();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    } finally {
      reFetchData();
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-full max-w-2xl bg-white rounded-2xl p-4 sm:p-6 flex flex-col gap-6 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-2xl sm:text-[32px] text-text-primary">
            Edit Team Member
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        {/* Basic User Info */}
        <div className="flex flex-col gap-4 w-full">
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputBox
              label="First Name"
              id="firstName"
              register={register}
              registerOptions={{ required: "First name is required !" }}
              errorMessage={errors?.firstName?.message}
              type="text"
              placeholder="Enter First Name"
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Last Name"
              id="lastName"
              register={register}
              registerOptions={{ required: "Last name is required !" }}
              errorMessage={errors?.lastName?.message}
              type="text"
              placeholder="Enter Last Name"
              className="w-full"
              bg="bg-white"
            />
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputBox
              label="Email"
              id="email"
              register={register}
              registerOptions={{ required: "Email  is required !" }}
              errorMessage={errors?.email?.message}
              type="email"
              placeholder="Enter Email"
              className="w-full"
              bg="bg-white"
            />

            <Selector
              control={control}
              id="role"
              label="Role"
              register={register}
              defaultValue={defaultData?.role?._id || ""}
              options={[
                {
                  label: defaultData?.role?.name || "No Role Assigned",
                  value: defaultData?.role?._id || "",
                },
              ]}
              className="w-full"
              required
            />
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputBox
              label="Priority No"
              id="rolePriority"
              register={register}
              registerOptions={{ required: "Role priority is required !" }}
              errorMessage={errors?.rolePriority?.message}
              type="number"
              min={0}
              placeholder="Priority No"
              className="w-full"
              bg="bg-white"
            />
          </div>

          <div className="w-full flex">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                {...register("resetPassword")}
                className="accent-primary w-4 h-4 cursor-pointer"
              />
              <span className="text-text-primary">Send password reset email</span>
            </label>
          </div>
        </div>

        <div className="w-full">
          <ActiveToggleButton
            className="!w-auto !justify-start gap-4 !p-0"
            id="status"
            register={register}
            control={control}
          />
        </div>

        <div className="flex justify-end w-full">
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-white w-full sm:w-auto sm:min-w-[160px] justify-center"
          >
            Update
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

export { EditTeamMember, InviteTeamMember };
