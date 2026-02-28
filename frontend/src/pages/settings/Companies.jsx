import { useEffect, useState } from "react";
import { BiGift, BiCalendar, BiCalendarCheck, BiBuilding, BiCheckCircle, BiXCircle } from "react-icons/bi";
import { FiEdit2, FiPlus } from "react-icons/fi";
import { HiOutlineOfficeBuilding } from "react-icons/hi";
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
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-xl mx-auto my-auto custom-scrollbar">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-6 sm:p-8 flex flex-col gap-8"
        >
          {/* HEADER */}
          <div className="flex justify-between items-center pb-4 border-b border-gray-100">
            <div>
              <h1 className="font-outfit font-bold text-2xl text-gray-900">
                Create Company
              </h1>
              <p className="text-sm text-gray-500 mt-1">Add a new company and its primary admin.</p>
            </div>
            <button type="button" onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          {/* BODY */}
          <div className="flex flex-col gap-8">
            {/* Company Info Section */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-2 border-b border-gray-100">
                <span className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">1</span>
                <h3 className="font-semibold text-gray-800 text-lg">Company Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-6">
                <InputBox
                  label="Company Name"
                  id="companyName"
                  placeholder="Enter company name"
                  register={register}
                  registerOptions={{ required: "Company name is required" }}
                  errorMessage={errors?.companyName?.message}
                  bg="bg-gray-50 hover:bg-white focus:bg-white transition-colors"
                />
                <InputBox
                  label="Company Email"
                  id="companyEmail"
                  type="email"
                  placeholder="Enter company email"
                  register={register}
                  registerOptions={{ required: "Company email is required" }}
                  errorMessage={errors?.companyEmail?.message}
                  bg="bg-gray-50 hover:bg-white focus:bg-white transition-colors"
                />
                <InputBox
                  label="Branches Limit"
                  id="branch"
                  type="number"
                  placeholder="Total branches (min 1)"
                  register={register}
                  registerOptions={{
                    required: "Branch count is required",
                    min: { value: 1, message: "At least 1 branch is required" },
                  }}
                  errorMessage={errors?.branch?.message}
                  bg="bg-gray-50 hover:bg-white focus:bg-white transition-colors"
                />
                <InputBox
                  label="Employees Limit"
                  id="employees"
                  type="number"
                  placeholder="Total employees (min 1)"
                  register={register}
                  registerOptions={{
                    required: "Employee count is required",
                    min: { value: 1, message: "At least 1 employee is required" },
                  }}
                  errorMessage={errors?.employees?.message}
                  bg="bg-gray-50 hover:bg-white focus:bg-white transition-colors"
                />
                <InputBox
                  label="Company Mobile"
                  id="companyMobile"
                  placeholder="Enter company mobile"
                  register={register}
                  bg="bg-gray-50 hover:bg-white focus:bg-white transition-colors"
                />
                <InputBox
                  label="Company Address"
                  id="companyAddress"
                  placeholder="Enter company address"
                  register={register}
                  bg="bg-gray-50 hover:bg-white focus:bg-white transition-colors"
                />
              </div>
            </div>

            {/* Admin Info Section */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-2 border-b border-gray-100">
                <span className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">2</span>
                <h3 className="font-semibold text-gray-800 text-lg">Admin Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-6">
                <InputBox
                  label="Admin First Name"
                  id="adminFirstName"
                  placeholder="Enter first name"
                  register={register}
                  bg="bg-gray-50 hover:bg-white focus:bg-white transition-colors"
                />
                <InputBox
                  label="Admin Last Name"
                  id="adminLastName"
                  placeholder="Enter last name"
                  register={register}
                  bg="bg-gray-50 hover:bg-white focus:bg-white transition-colors"
                />
                <InputBox
                  label="Admin Email"
                  id="adminEmail"
                  type="email"
                  placeholder="Enter admin email"
                  register={register}
                  registerOptions={{ required: "Admin email is required" }}
                  errorMessage={errors?.adminEmail?.message}
                  bg="bg-gray-50 hover:bg-white focus:bg-white transition-colors"
                />
                <InputBox
                  label="Admin Password"
                  id="adminPassword"
                  type="password"
                  placeholder="Enter password"
                  register={register}
                  registerOptions={{ required: "Password is required" }}
                  errorMessage={errors?.adminPassword?.message}
                  bg="bg-gray-50 hover:bg-white focus:bg-white transition-colors"
                />
                <InputBox
                  label="Admin Mobile"
                  id="adminMobile"
                  placeholder="Enter admin mobile"
                  register={register}
                  bg="bg-gray-50 hover:bg-white focus:bg-white transition-colors"
                />
              </div>
            </div>

            {/* SUBSCRIPTION PLAN Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b border-gray-100">
                <span className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">3</span>
                <h3 className="font-semibold text-gray-800 text-lg">Subscription Plan <span className="text-red-500">*</span></h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {SUBSCRIPTION_PLANS.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setValue("subscriptionPlan", plan.id, { shouldValidate: true })}
                    className={`
                      relative flex flex-col items-start gap-3 p-5 rounded-2xl border-2 text-left
                      transition-all duration-200 ease-in-out group outline-none
                      ${selectedPlan === plan.id
                        ? "border-primary bg-primary/5 shadow-md shadow-primary/10 scale-[1.02]"
                        : "border-gray-200 bg-white hover:border-primary/40 hover:shadow-sm"
                      }
                    `}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className={`p-2.5 rounded-xl ${selectedPlan === plan.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-primary/10 group-hover:text-primary'} transition-colors`}>
                        <plan.icon size={26} />
                      </div>
                      {selectedPlan === plan.id && (
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-sm">
                          <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        </div>
                      )}
                    </div>
                    <div className="mt-1">
                      <span className={`block font-bold text-lg ${selectedPlan === plan.id ? "text-primary" : "text-gray-700"}`}>
                        {plan.label}
                      </span>
                      <span className="block text-sm text-gray-500 font-medium mt-1">
                        Duration: {plan.duration}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
              {errors.subscriptionPlan && (
                <span className="text-sm text-red-500 font-medium mt-1 inline-block">{errors.subscriptionPlan.message}</span>
              )}
              <input
                type="hidden"
                {...register("subscriptionPlan", { required: "Please select a subscription plan" })}
              />
            </div>
          </div>

          {/* FOOTER */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100 mt-2">
            <Button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 font-medium rounded-xl transition-colors"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isSubmitting}
              className="px-8 py-2.5 bg-primary hover:bg-primary/90 text-white font-medium rounded-xl shadow-sm shadow-primary/30 transition-all font-outfit"
            >
              Create Company
            </Button>
          </div>
        </form>
      </div>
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
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl mx-auto my-auto overflow-hidden">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-6 sm:p-8 flex flex-col gap-6"
        >
          {/* HEADER */}
          <div className="flex justify-between items-center pb-4 border-b border-gray-100">
            <div>
              <h1 className="font-outfit font-bold text-2xl text-gray-900">
                Edit Usage Limits
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Update limits for <span className="font-semibold text-gray-700">{company?.name}</span>
              </p>
            </div>
            <button type="button" onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          {/* BODY */}
          <div className="flex flex-col gap-6 py-2">
            <InputBox
              label="Company Name"
              id="companyName"
              register={register}
              isfrezz={true}
              bg="bg-gray-100 text-gray-500 cursor-not-allowed"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-1">
              <InputBox
                label="Branches Limit"
                id="branch"
                type="number"
                register={register}
                registerOptions={{
                  required: "Branch count is required",
                  min: { value: 1, message: "At least 1 branch is required" },
                }}
                errorMessage={errors?.branch?.message}
                bg="bg-gray-50 hover:bg-white focus:bg-white transition-colors"
                required
              />

              <InputBox
                label="Employees Limit"
                id="employees"
                type="number"
                register={register}
                registerOptions={{
                  required: "Employee count is required",
                  min: { value: 1, message: "At least 1 employee is required" },
                }}
                errorMessage={errors?.employees?.message}
                bg="bg-gray-50 hover:bg-white focus:bg-white transition-colors"
                required
              />
            </div>
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3 items-start mt-2">
              <svg className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <p className="text-sm text-amber-700">
                <strong className="font-semibold">Note:</strong> Reducing these limits will not automatically delete existing branches or employees created by this company, but will prevent them from adding new ones until they fall below the new limits.
              </p>
            </div>
          </div>

          {/* FOOTER */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100">
            <Button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 font-medium rounded-xl transition-colors"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              loading={isSubmitting}
              className="px-8 py-2.5 bg-primary hover:bg-primary/90 text-white font-medium rounded-xl shadow-sm shadow-primary/30 transition-all font-outfit"
            >
              Save Changes
            </Button>
          </div>
        </form>
      </div>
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
        <div className="flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <div className={`mt-0.5 p-2 rounded-full ${currentStatus === "active" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}>
              {currentStatus === "active" ? <BiXCircle size={20} /> : <BiCheckCircle size={20} />}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">
                {currentStatus === "active" ? "Deactivate" : "Activate"} Company
              </p>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                Are you sure you want to {currentStatus === "active" ? "deactivate" : "activate"} this company?
                {currentStatus === "active" ? " They will lose access to the platform." : " They will regain access to the platform."}
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-3 pt-3 border-t border-gray-100">
            <button
              className="px-4 py-1.5 text-xs font-medium rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-colors"
              onClick={closeToast}
            >
              Cancel
            </button>

            <button
              className={`px-4 py-1.5 text-xs font-medium rounded-lg text-white transition-colors ${currentStatus === "active" ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"}`}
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
        className: "rounded-xl overflow-hidden shadow-xl"
      }
    );
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="w-full max-w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-8">
      {/* HEADER AREA */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold font-outfit text-gray-900 tracking-tight">Companies</h2>
          <p className="text-sm text-gray-500 mt-1.5">Manage all registered companies, admins, and their subscriptions.</p>
        </div>
        <Button
          className="bg-primary hover:bg-primary/90 text-white shadow-sm shadow-primary/30 rounded-xl px-5 py-2.5 flex items-center gap-2 transition-all w-full sm:w-auto justify-center"
          onClick={() => setOpen(true)}
        >
          <FiPlus className="w-5 h-5" />
          <span className="font-medium font-outfit">Create Company</span>
        </Button>
      </div>

      {/* TABLE CONTAINER */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50/80 border-b border-gray-100 text-gray-600 font-medium font-outfit">
              <tr>
                <th className="px-6 py-4 whitespace-nowrap">Company Info</th>
                <th className="px-6 py-4 whitespace-nowrap">Admin Contact</th>
                <th className="px-6 py-4 whitespace-nowrap text-center">Usage Limits</th>
                <th className="px-6 py-4 whitespace-nowrap">Subscription</th>
                <th className="px-6 py-4 whitespace-nowrap text-center">Status</th>
                <th className="px-6 py-4 whitespace-nowrap text-center text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {companies.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-16 px-6 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-500 gap-4">
                      <span className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center shadow-inner">
                        <HiOutlineOfficeBuilding className="w-10 h-10 text-gray-300" />
                      </span>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-800">No companies found</h4>
                        <p className="text-sm mt-1 max-w-sm mx-auto text-gray-400">There are no registered companies yet. Click "Create Company" to add a new client to the platform.</p>
                      </div>
                    </div>
                  </td>
                </tr>
              )}

              {companies.map((admin) => {
                const company = admin.company;
                if (!company) return null;

                return (
                  <tr key={company._id} className="hover:bg-gray-50/60 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-lg shadow-sm border border-primary/20 shrink-0 font-outfit">
                          {company.name?.charAt(0)?.toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-semibold text-gray-900 group-hover:text-primary transition-colors truncate text-base">{company.name}</h4>
                          <p className="text-sm text-gray-500 mt-0.5 truncate max-w-[200px] xl:max-w-xs">{company.address || "No address provided"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-900">{admin.firstName} {admin.lastName}</span>
                        <span className="text-sm text-gray-500 mt-0.5">{admin.email}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-5">
                        <div className="flex flex-col items-center">
                          <span className="font-bold text-gray-800 text-base">{company.branch}</span>
                          <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">Branches</span>
                        </div>
                        <div className="w-px h-8 bg-gray-200"></div>
                        <div className="flex flex-col items-center">
                          <span className="font-bold text-gray-800 text-base">{company.employees}</span>
                          <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">Employees</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1.5">
                        <span className="text-sm font-semibold text-gray-800 flex items-center gap-1.5 bg-gray-50 w-fit px-2 py-1 rounded-lg border border-gray-100">
                          {company.subscription?.plan === 'yearly' && <BiCalendarCheck className="text-primary" size={16} />}
                          {company.subscription?.plan === '6_months' && <BiCalendar className="text-primary" size={16} />}
                          {company.subscription?.plan === 'free_trial' && <BiGift className="text-primary" size={16} />}
                          {formatPlan(company.subscription?.plan)}
                        </span>
                        <span className="text-[12px] text-gray-500 font-medium pl-1">
                          Exp: {formatDate(company.subscription?.endDate)}
                        </span>
                        {isSubscriptionExpired(company.subscription?.endDate) && (
                          <span className="mt-1 inline-flex w-fit px-2.5 py-0.5 rounded-md bg-red-50 text-red-600 text-[10px] font-bold border border-red-100 tracking-wide">
                            EXPIRED
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => toggleStatus(company._id, company.status)}
                        className={`
                            inline-flex items-center justify-center px-3 py-1.5 rounded-full text-xs font-semibold border transition-all hover:shadow-sm
                            ${company.status === "active"
                            ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                            : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                          }
                          `}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 shadow-sm ${company.status === "active" ? "bg-green-500" : "bg-red-500"}`}></span>
                        {company.status === "active" ? "Active" : "Inactive"}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setEditCompany(company)}
                        className="p-2.5 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-colors inline-block"
                        title="Edit Usage Limits"
                      >
                        <FiEdit2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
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
