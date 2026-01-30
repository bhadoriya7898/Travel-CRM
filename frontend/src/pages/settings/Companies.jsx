import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "../../utils/axiosInstance";
import Loader from "../../components/minorComponent/Loader";

const Companies = () => {
  const [loading, setLoading] = useState(true);
  const [companies, setCompanies] = useState([]);
  const [refresh, setRefresh] = useState(false);

  // modal
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    companyName: "",
    companyEmail: "",
    companyMobile: "",
    companyAddress: "",
    adminFirstName: "",
    adminLastName: "",
    adminEmail: "",
    adminPassword: "",
    adminMobile: "",
  });

  // 🔄 Fetch companies
  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/companies/all");
      setCompanies(data.admins || []); // API returns { admins: [...] } which contains company populated
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load companies");
    } finally {
      setLoading(false);
    }
  };

  // ➕ Create company
  const createCompany = async () => {
    const required = [
      "companyName",
      "companyEmail",
      "adminEmail",
      "adminPassword",
    ];

    for (const key of required) {
      if (!form[key]) {
        return toast.error("Please fill all required fields");
      }
    }

    try {
      await axios.post("/companies/create", form);
      toast.success("Company created successfully");
      setOpen(false);
      setForm({
        companyName: "",
        companyEmail: "",
        companyMobile: "",
        companyAddress: "",
        adminFirstName: "",
        adminLastName: "",
        adminEmail: "",
        adminPassword: "",
        adminMobile: "",
      });
      setRefresh(!refresh);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to create company");
    }
  };

  // 🔄 Toggle Status
  const toggleStatus = async (id) => {
    try {
      const { data } = await axios.put(`/companies/${id}/status`);
      toast.success(data.message);
      setRefresh(!refresh);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update status");
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, [refresh]);

  if (loading) return <Loader />;

  return (
    <div className="w-full">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Companies</h2>
        <button
          className="bg-primary text-white px-4 py-2 rounded-lg"
          onClick={() => setOpen(true)}
        >
          + Create Company
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto border rounded-xl">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left">Company</th>
              <th className="px-4 py-3 text-left">Admin</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">DB URI</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>

          <tbody>
            {companies.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-400">
                  No companies found
                </td>
              </tr>
            )}

            {companies.map((adminUser) => {
              const company = adminUser.company; // Access populated company details
              if (!company) return null;
              
              return (
              <tr key={company._id} className="border-b">
                <td className="px-4 py-3 font-medium">{company.name}</td>
                <td className="px-4 py-3">
                  {adminUser.firstName} {adminUser.lastName}
                </td>
                <td className="px-4 py-3">{adminUser.email}</td>
                <td className="px-4 py-3 text-xs truncate max-w-[260px]">
                  {company.DB_URI}
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => toggleStatus(company._id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-200 ${
                      company.status === "active"
                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                        : "bg-red-100 text-red-600 hover:bg-red-200"
                    }`}
                  >
                    {company.status === "active" ? "Active" : "Inactive"}
                  </button>
                </td>
              </tr>
            )})}
          </tbody>
        </table>
      </div>


     {/* CREATE MODAL */}
{open && (
  <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center px-3">
    <div className="
      bg-white
      w-full
      max-w-[520px]
      max-h-[90vh]
      rounded-xl
      shadow-lg
      flex
      flex-col
    ">
      {/* HEADER */}
      <div className="px-5 py-4 border-b flex justify-between items-center">
        <h3 className="text-lg font-bold text-text-primary">
          Create Company
        </h3>
        <button
          onClick={() => setOpen(false)}
          className="text-gray-500 hover:text-black text-xl"
        >
          ✕
        </button>
      </div>

      {/* BODY (SCROLLABLE) */}
      <div className="px-5 py-4 overflow-y-auto flex-1 space-y-3">
        <input
          className="w-full border p-2 rounded"
          placeholder="Company Name *"
          value={form.companyName}
          onChange={(e) =>
            setForm({ ...form, companyName: e.target.value })
          }
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Company Email *"
          value={form.companyEmail}
          onChange={(e) =>
            setForm({ ...form, companyEmail: e.target.value })
          }
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Company Mobile"
          value={form.companyMobile}
          onChange={(e) =>
            setForm({ ...form, companyMobile: e.target.value })
          }
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Company Address"
          value={form.companyAddress}
          onChange={(e) =>
            setForm({ ...form, companyAddress: e.target.value })
          }
        />


        <hr className="my-2" />

        <input
          className="w-full border p-2 rounded"
          placeholder="Admin First Name"
          value={form.adminFirstName}
          onChange={(e) =>
            setForm({ ...form, adminFirstName: e.target.value })
          }
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Admin Last Name"
          value={form.adminLastName}
          onChange={(e) =>
            setForm({ ...form, adminLastName: e.target.value })
          }
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Admin Email *"
          value={form.adminEmail}
          onChange={(e) =>
            setForm({ ...form, adminEmail: e.target.value })
          }
        />

        <input
          className="w-full border p-2 rounded"
          type="password"
          placeholder="Admin Password *"
          value={form.adminPassword}
          onChange={(e) =>
            setForm({ ...form, adminPassword: e.target.value })
          }
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Admin Mobile"
          value={form.adminMobile}
          onChange={(e) =>
            setForm({ ...form, adminMobile: e.target.value })
          }
        />
      </div>

      {/* FOOTER */}
      <div className="px-5 py-4 border-t flex justify-end gap-3">
        <button
          className="px-4 py-2 border rounded"
          onClick={() => setOpen(false)}
        >
          Cancel
        </button>
        <button
          className="px-4 py-2 bg-primary text-white rounded"
          onClick={createCompany}
        >
          Create Company
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
};

export default Companies;
