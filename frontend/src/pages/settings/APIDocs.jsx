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
        if (data.success && data.apiToken?.tokens?.authToken) {
          setToken(data.apiToken.tokens); // tokens is an object; use tokens.authToken for just the string
        } else {
          setToken(null);
        }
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
        if (res?.data?.additionalFeature) {
          setValue(
            "enabled",
            res.data.additionalFeature.enabled === true ? "active" : "inactive"
          );
        }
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
      if (data.success && data.tokens?.authToken) {
        setToken(data.tokens);
        setCopied(false);
      }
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
    <div>
      <div className="flex w-full justify-between items-center flex-wrap mb-4 gap-[20px]">
        <h1 className="font-outfit font-semibold text-[24px] text-text-primary">
          Third-Party Integrations
        </h1>
        <span className="flex flex-row gap-3 flex-wrap">
          <div className="flex  items-center gap-2 ">
            <BranchSelector
              className="!w-[200px]"
              setSelectedBranch={setSelectedBranch}
              selectedBranch={selectedBranch}
            />
          </div>
        </span>
      </div>
      <p className="mb-4 text-text-secondary">
        Generate an API token to securely add queries from a third-party
        website.
        <br />
        <span className="text-primary font-semibold">
          Use the generated token in your request headers.
        </span>
      </p>
      <div>
        <ActiveToggleButton
          label="Enable / Disable "
          className="!w-fit"
          id="enabled"
          register={register}
          control={control}
          onClick={toggleFeature}
        />
      </div>
      {status === "active" && (
        <div>
          <div className="flex items-center gap-5 flex-wrap mb-6">
            <Button
              onClick={generateToken}
              className="bg-primary text-white"
              type="button"
            >
              Generate API Token
            </Button>
            {token?.authToken && (
              <div className="flex items-center gap-2">
                <div
                  className="max-w-xs truncate bg-gray-100 p-2 rounded border border-gray-200 text-gray-700 text-sm overflow-hidden"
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
              </div>
            )}
          </div>
          <div className="flex flex-col gap-[10px]">
            <span className="block font-semibold text-gray-700">
              Example: Add Query via API
            </span>
            <pre className="bg-border-color p-[10px] rounded-[10px]">
              <h1 className="flex justify-end">
                <Button
                  onClick={() =>
                    navigator.clipboard.writeText(
                      JSON.stringify(sampleBody, null, 2)
                    )
                  }
                >
                  <MdContentCopy />
                </Button>
              </h1>
              {`fetch("https://travelcrm-0vyo.onrender.com/api/v1/query/create/third-party", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-token": "YOUR_TOKEN_HERE"
  },
  body: JSON.stringify(${JSON.stringify(sampleBody, null, 2)})
});`}
            </pre>
          </div>
          <div className="flex flex-col gap-[10px]">
            <div className="text-text-secondary">
              <span className="font-semibold">Enums:</span> type (client, agent,
              corporate), priority (general, hot) <br />
              <span className="font-semibold">Optional fields:</span> lastName,
              child, infant, company, gst, address, secondMobile, secondEmail,
              assignTo, service, remark
            </div>
            <p className="text-red-600 font-medium ">
              Keep your API token secure. Never share it publicly.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default APIDocs;
