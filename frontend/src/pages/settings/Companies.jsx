import { useEffect, useState } from "react";
import { BiGift, BiCalendar, BiCalendarCheck } from "react-icons/bi";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";

// Subscription plan definitions
const SUBSCRIPTION_PLANS = [
  {
    id: "free_trial",
    label: "Free Trial",
    duration: "7 Days",
    icon: BiGift,
  },
  {
    id: "6_months",
    label: "6 Months",
    duration: "6 Months",
    icon: BiCalendar,
  },
  {
    id: "yearly",
    label: "Yearly",
    duration: "1 Year",
    icon: BiCalendarCheck,
  },
];

const formatPlan = (plan) => {
  if (plan === "free_trial") return "Free Trial";
  if (plan === "6_months") return "6 Months";
  if (plan === "yearly") return "Yearly";
  return plan || "—";
};

const isSubscriptionExpired = (endDate) => {
  if (!endDate) return false;
  return new Date() > new Date(endDate);
};

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

import axiosInstance from "../../utils/axiosInstance";
import Loader from "../../components/minorComponent/Loader";
import Button from "../../components/ui/Button";
import InputBox from "../../components/ui/InputBox";
import ModalContainer from "../../components/ui/ModalContainer";

/* CREATE COMPANY MODAL */
const CreateCompany = ({ onClose, refreshList }) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      companyName: "",
      companyEmail: "",
      companyMobile: "",
      companyAddress: "",
      branch: "",
      employees: "",
      adminFirstName: "",
      adminLastName: "",
      adminEmail: "",
      adminPassword: "",
      adminMobile: "",
      subscriptionPlan: "free_trial",
    },
  });

  const selectedPlan = watch("subscriptionPlan");

  const onSubmit = async (data) => {
    if (
      !data.companyName ||
      !data.companyEmail ||
      !data.branch ||
      !data.employees ||
      !data.adminEmail ||
      !data.adminPassword ||
      !data.subscriptionPlan
    ) {
      toast.error("Please fill all required fields for Company and Admin");
      return;
    }

    try {
      await axiosInstance.post("/companies/create", {
        // COMPANY
        companyName: data.companyName,
        companyEmail: data.companyEmail,
        companyMobile: data.companyMobile,
        companyAddress: data.companyAddress,
        companyBranch: Number(data.branch),
        companyEmployees: Number(data.employees),
        subscriptionPlan: data.subscriptionPlan,

        // ADMIN
        adminFirstName: data.adminFirstName,
        adminLastName: data.adminLastName,
        adminEmail: data.adminEmail,
        adminPassword: data.adminPassword,
        adminMobile: data.adminMobile,
      });

      toast.success("Company created successfully");
      reset();
      onClose();
      refreshList();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to create company");
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[40px]"
      >
        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Create Company
          </h1>
          <Button onClick={onClose}>X</Button>
        </div>

        {/* BODY */}
        <div className="flex flex-col gap-[30px] ml-5">
          <span className="flex gap-[22px]">
            <InputBox
              label="Company Name"
              id="companyName"
              placeholder="Enter company name"
              register={register}
              registerOptions={{ required: "Company name is required" }}
              errorMessage={errors?.companyName?.message}
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Company Email"
              id="companyEmail"
              type="email"
              placeholder="Enter company email"
              register={register}
              registerOptions={{ required: "Company email is required" }}
              errorMessage={errors?.companyEmail?.message}
              className="w-full"
              bg="bg-white"
            />
          </span>

          <span className="flex gap-[22px]">
            <InputBox
              label="Branches"
              id="branch"
              type="number"
              placeholder="Total branches (min 1)"
              register={register}
              registerOptions={{
                required: "Branch count is required",
                min: { value: 1, message: "At least 1 branch is required" },
              }}
              errorMessage={errors?.branch?.message}
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Employees"
              id="employees"
              type="number"
              placeholder="Total employees (min 1)"
              register={register}
              registerOptions={{
                required: "Employee count is required",
                min: { value: 1, message: "At least 1 employee is required" },
              }}
              errorMessage={errors?.employees?.message}
              className="w-full"
              bg="bg-white"
            />
          </span>

          <span className="flex gap-[22px]">
            <InputBox
              label="Company Mobile"
              id="companyMobile"
              placeholder="Enter company mobile"
              register={register}
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Company Address"
              id="companyAddress"
              placeholder="Enter company address"
              register={register}
              className="w-full"
              bg="bg-white"
            />
          </span>

          <span className="flex gap-[22px]">
            <InputBox
              label="Admin First Name"
              id="adminFirstName"
              placeholder="Enter first name"
              register={register}
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Admin Last Name"
              id="adminLastName"
              placeholder="Enter last name"
              register={register}
              className="w-full"
              bg="bg-white"
            />
          </span>

          <span className="flex gap-[22px]">
            <InputBox
              label="Admin Email"
              id="adminEmail"
              type="email"
              placeholder="Enter admin email"
              register={register}
              registerOptions={{ required: "Admin email is required" }}
              errorMessage={errors?.adminEmail?.message}
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Admin Password"
              id="adminPassword"
              type="password"
              placeholder="Enter password"
              register={register}
              registerOptions={{ required: "Password is required" }}
              errorMessage={errors?.adminPassword?.message}
              className="w-full"
              bg="bg-white"
            />
          </span>

          <InputBox
            label="Admin Mobile"
            id="adminMobile"
            placeholder="Enter admin mobile"
            register={register}
            className="w-full"
            bg="bg-white"
          />

          {/* SUBSCRIPTION PLAN */}
          <div className="flex flex-col gap-[10px]">
            <label className="text-sm font-semibold text-gray-700">
              Subscription Plan <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-[12px]">
              {SUBSCRIPTION_PLANS.map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setValue("subscriptionPlan", plan.id)}
                  className={`flex-1 flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all cursor-pointer ${
                    selectedPlan === plan.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <plan.icon
                    size={24}
                    className={selectedPlan === plan.id ? "text-blue-500" : "text-gray-400"}
                  />
                  <span
                    className={`text-xs font-bold ${
                      selectedPlan === plan.id ? "text-blue-600" : "text-gray-700"
                    }`}
                  >
                    {plan.label}
                  </span>
                  <span className="text-[10px] text-gray-400">{plan.duration}</span>
                </button>
              ))}
            </div>
            <input type="hidden" {...register("subscriptionPlan", { required: true })} />
          </div>
        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-[10px]">
          <Button
            onClick={onClose}
            className="border-1 border-border-color !w-[50%] justify-center"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={isSubmitting}
            className="bg-primary text-white !w-[50%] justify-center"
          >
            Create
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

/* EDIT COMPANY MODAL */
const EditCompany = ({ company, onClose, refreshList }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      companyName: company?.name || "",
      branch: company?.branch || "",
      employees: company?.employees || "",
    },
  });

  const onSubmit = async (data) => {
    try {
      await axiosInstance.put(`/companies/${company._id}/update`, {
        branch: Number(data.branch),
        employees: Number(data.employees),
      });

      toast.success("Company updated successfully");
      onClose();
      refreshList();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update company");
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[40px]"
      >
        <div className="flex justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Edit Company
          </h1>
          <Button onClick={onClose}>X</Button>
        </div>

        <div className="flex flex-col gap-[30px] ml-5">

          <span className="flex gap-[22px]">
            <InputBox
              label="Branches"
              id="branch"
              type="number"
              register={register}
              registerOptions={{
                required: "Branch count is required",
                min: { value: 1, message: "At least 1 branch is required" },
              }}
              errorMessage={errors?.branch?.message}
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Employees"
              id="employees"
              type="number"
              register={register}
              registerOptions={{
                required: "Employee count is required",
                min: { value: 1, message: "At least 1 employee is required" },
              }}
              errorMessage={errors?.employees?.message}
              className="w-full"
              bg="bg-white"
            />
          </span>
        </div>

        <div className="flex justify-end gap-[10px]">
          <Button
            onClick={onClose}
            className="border-1 border-border-color !w-[50%] justify-center"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={isSubmitting}
            className="bg-primary text-white !w-[50%] justify-center"
          >
            Update
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

/*COMPANIES PAGE*/
const Companies = () => {
  const [loading, setLoading] = useState(true);
  const [companies, setCompanies] = useState([]);
  const [open, setOpen] = useState(false);
  const [editCompany, setEditCompany] = useState(null); // For handling edit modal

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/companies/all");
      setCompanies(res.data.admins || []);
    } catch {
      toast.error("Failed to load companies");
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = (id, currentStatus) => {
    toast.warn(
      ({ closeToast }) => (
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">
            Are you sure you want to{" "}
            <span className="font-semibold">
              {currentStatus === "active" ? "deactivate" : "activate"}
            </span>{" "}
            this company?
          </p>

          <div className="flex justify-end gap-2 mt-2">
            <button
              className="px-3 py-1 text-xs rounded border"
              onClick={closeToast}
            >
              Cancel
            </button>

            <button
              className="px-3 py-1 text-xs rounded bg-primary text-white"
              onClick={async () => {
                closeToast();
                try {
                  const res = await axiosInstance.put(
                    `/companies/${id}/status`
                  );
                  toast.success(res.data.message);
                  fetchCompanies();
                } catch {
                  toast.error("Failed to update status");
                }
              }}
            >
              Confirm
            </button>
          </div>
        </div>
      ),
      {
        autoClose: false,
        closeOnClick: false,
        draggable: false,
      }
    );
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Companies</h2>
        <Button className="bg-primary text-white" onClick={() => setOpen(true)}>
          + Create Company
        </Button>
      </div>

      <div className="overflow-x-auto border rounded-xl bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left">Company</th>
              <th className="px-4 py-3 text-left">Admin</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Branches</th>
              <th className="px-4 py-3 text-left">Employees</th>
              <th className="px-4 py-3 text-left">Subscription</th>
              <th className="px-4 py-3 text-center">Status</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {companies.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center py-6 text-gray-400">
                  No companies found
                </td>
              </tr>
            )}

            {companies.map((admin) => {
              const company = admin.company;
              if (!company) return null;

              return (
                <tr key={company._id} className="border-b">
                  <td className="px-4 py-3 font-medium">{company.name}</td>
                  <td className="px-4 py-3">
                    {admin.firstName} {admin.lastName}
                  </td>
                  <td className="px-4 py-3">{admin.email}</td>
                  <td className="px-4 py-3">{company.branch}</td>
                  <td className="px-4 py-3">{company.employees}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-semibold text-gray-700">
                        {formatPlan(company.subscription?.plan)}
                      </span>
                      <span className="text-[11px] text-gray-400">
                        Expires: {formatDate(company.subscription?.endDate)}
                      </span>
                      {isSubscriptionExpired(company.subscription?.endDate) && (
                        <span className="mt-0.5 inline-block px-2 py-0.5 rounded-full bg-red-100 text-red-600 text-[10px] font-bold">
                          EXPIRED
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => toggleStatus(company._id, company.status)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        company.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {company.status}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => setEditCompany(company)}
                      className="text-blue-600 hover:text-blue-800 font-medium text-xs"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {open && (
        <CreateCompany
          onClose={() => setOpen(false)}
          refreshList={fetchCompanies}
        />
      )}

      {editCompany && (
        <EditCompany
          company={editCompany}
          onClose={() => setEditCompany(null)}
          refreshList={fetchCompanies}
        />
      )}
    </div>
  );
};

export default Companies;
