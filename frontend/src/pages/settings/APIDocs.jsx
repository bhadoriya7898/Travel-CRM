import React, { useState, useEffect } from "react";
import BranchSelector from "../../components/ui/BranchSelector";
import Button from "../../components/ui/Button";
import ActiveToggleButton from "../../components/ui/ActiveToggleButton";
import { useForm } from "react-hook-form";
import axiosInstance from "../../utils/axiosInstance";
import { MdContentCopy } from "react-icons/md";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const sampleBody = {
  type: "client",
  firstName: "Jane",
  lastName: "Doe",
  email: "jane.doe@example.com",
  mobile: "9876543210",
  city: "Mumbai",
  destination: "Goa",
  fromDate: "2025-12-01",
  toDate: "2025-12-07",
  adult: 2,
  child: 1,
  infant: 0,
  leadSource: "Website",
  priority: "hot",
  company: "Doe Travels",
  gst: "27ABCDE1234X1Z5",
  address: "123 Palm Avenue, Mumbai",
  secondMobile: "9123456789",
  secondEmail: "jane.alt@example.com",
  assignTo: "employee_id",
  service: "Flight, Hotel",
  remark: "Prefers sea view",
};

const APIDocs = () => {
  const { user } = useSelector((state) => state.auth);
  const [token, setToken] = useState(null);
  const [copied, setCopied] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState(null);

  const { control, register, watch, setValue } = useForm();
  const status = watch("enabled");

  useEffect(() => {
    if (!selectedBranch?._id) return;
    const fetchToken = async () => {
      try {
        const { data } = await axiosInstance.get(
          `/api-token/get/feature?feature=add_query&branch=${selectedBranch._id}`
        );
        setToken(data?.apiToken?.tokens || null);
      } catch {
        setToken(null);
      }
    };
    fetchToken();
  }, [selectedBranch?._id]);

  useEffect(() => {
    if (!selectedBranch?._id) return;
    const getToggleDetails = async () => {
      try {
        const res = await axiosInstance.get(
          `admin-settings/additional-features?feature=add_query&branch=${selectedBranch._id}`
        );
        setValue(
          "enabled",
          res?.data?.additionalFeature?.enabled ? "active" : "inactive"
        );
      } catch (error) {
        console.log(error);
      }
    };
    getToggleDetails();
  }, [selectedBranch?._id, setValue]);

  const generateToken = async () => {
    if (!selectedBranch?._id) return;
    try {
      const { data } = await axiosInstance.post("/query/api-token", {
        branch: selectedBranch._id,
      });
      setToken(data?.tokens || null);
      setCopied(false);
    } catch (err) {
      console.log(err);
    }
  };

  const toggleFeature = async () => {
    if (!selectedBranch?._id) return;
    try {
      const res = await axiosInstance.post(
        "admin-settings/additional-features/toggle",
        {
          name: "add_query",
          branch: selectedBranch._id,
          user: user?._id,
        }
      );
      toast.success(res.data.message);
    } catch (err) {
      console.log(err);
    }
  };

  const handleCopy = () => {
    if (!token?.authToken) return;
    navigator.clipboard.writeText(token.authToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="flex flex-col gap-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="font-semibold text-xl md:text-2xl text-text-primary">
          Third-Party Integrations
        </h1>

        <BranchSelector
          className="w-full md:w-[220px]"
          setSelectedBranch={setSelectedBranch}
          selectedBranch={selectedBranch}
        />
      </div>

      <p className="text-text-secondary text-sm md:text-base">
        Generate an API token to securely add queries from a third-party website.
        <br />
        <span className="text-primary font-semibold">
          Use the generated token in your request headers.
        </span>
      </p>

      {/* Toggle */}
      <ActiveToggleButton
        label="Enable / Disable"
        className="w-fit"
        id="enabled"
        register={register}
        control={control}
        onClick={toggleFeature}
      />

      {status === "active" && (
        <>
          {/* Token Section */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Button
              onClick={generateToken}
              className="bg-primary text-white w-full sm:w-auto"
              type="button"
            >
              Generate API Token
            </Button>

            {token?.authToken && (
              <div className="flex items-center gap-2 flex-wrap">
                <div
                  className="max-w-[200px] sm:max-w-[350px] truncate bg-gray-100 p-2 rounded border text-sm"
                  title={token.authToken}
                >
                  {token.authToken}
                </div>
                <Button
                  className="bg-text-secondary text-white"
                  onClick={handleCopy}
                >
                  <MdContentCopy />
                </Button>
                {copied && (
                  <span className="text-green-600 text-sm">Copied!</span>
                )}
              </div>
            )}
          </div>

          {/* Code Example */}
          <div className="flex flex-col gap-3">
            <span className="font-semibold text-gray-700">
              Example: Add Query via API
            </span>

            <div className="relative">
              <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-x-auto whitespace-pre-wrap break-words">
                {`fetch("https://travelcrm-0vyo.onrender.com/api/v1/query/create/third-party", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-token": "YOUR_TOKEN_HERE"
  },
  body: JSON.stringify(${JSON.stringify(sampleBody, null, 2)})
});`}
              </pre>

              <Button
                className="absolute top-2 right-2 bg-white shadow"
                onClick={() =>
                  navigator.clipboard.writeText(
                    JSON.stringify(sampleBody, null, 2)
                  )
                }
              >
                <MdContentCopy />
              </Button>
            </div>
          </div>

          {/* Notes */}
          <div className="text-text-secondary text-sm">
            <span className="font-semibold">Enums:</span> type (client, agent, corporate), priority (general, hot)
            <br />
            <span className="font-semibold">Optional fields:</span> lastName, child, infant, company, gst, address, secondMobile, secondEmail, assignTo, service, remark
          </div>

          <p className="text-red-600 font-medium">
            Keep your API token secure. Never share it publicly.
          </p>
        </>
      )}
    </div>
  );
};

export default APIDocs;