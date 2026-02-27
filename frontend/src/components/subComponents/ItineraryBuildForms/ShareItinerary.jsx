/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import Button from "../../ui/Button";
import ModalContainer from "../../ui/ModalContainer";
import { useForm } from "react-hook-form";
import axiosInstance from "../../../utils/axiosInstance";
import InputBox from "../../ui/InputBox";
import { FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import { BiCopy } from "react-icons/bi";
import TableLayout from "../../../layout/TableLayout";
import { toast } from "react-toastify";

const ShareItinerary = ({ onChange, itineraryId = "" }) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting },
  } = useForm();
  const selectedItems = watch("selectedItems", []); // live watch of selections

  const [isPrivatly, setPrivatly] = useState(true);
  const [filteredClients, setFilteredClients] = useState([]);

  const [clientsDetails, setClientsDetails] = useState([]);

  const [linkSharing, setLinkSharing] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const withPriceLink = `${
    import.meta.env.VITE_FRONTEND_URL
  }sharePackage/itinerary-final/${itineraryId}`;
  const withoutPriceLink = `${
    import.meta.env.VITE_FRONTEND_URL
  }share/itinerary-final/${itineraryId}`;

  const fetchItinerary = async () => {
    try {
      const res = await axiosInstance.get(`itinerary/get/${itineraryId}`);
      setLinkSharing(res?.data?.itinerary?.linkSharing);
    } catch (error) {
      toast.error("Not getting itenry");
      console.error(error);
    }
  };

  const fetchClientsDetails = async () => {
    try {
      const res = await axiosInstance.get("client/get");

      console.log(res.data.clients);
      setClientsDetails(res.data.clients);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCheckbox = (email) => {
    const newSelected = selectedItems.includes(email)
      ? selectedItems.filter((item) => item !== email)
      : [...selectedItems, email];

    setValue("selectedItems", newSelected, { shouldValidate: true });
  };

  const getFilteredClients = (query = "", clients = clientsDetails) => {
    if (!clients) return;

    const lowerQuery = query.toLowerCase();

    const filtered = clients.filter((client) => {
      const fullName = `${client.firstName} ${client.lastName}`.toLowerCase();
      const email = client.email?.toLowerCase() || "";
      const mobile = client.mobile?.toString() || "";

      return (
        fullName.includes(lowerQuery) ||
        email.includes(lowerQuery) ||
        mobile.includes(lowerQuery)
      );
    });

    setFilteredClients(filtered);
  };

  const linkSharingToggle = async () => {
    setLinkSharing(!linkSharing);
    try {
      const payload = {
        _id: itineraryId,
      };
      const res = await axiosInstance.post(`itinerary/link-sharing`, payload);
      // setLinkSharing(res.data.linkSharing)
      console.log(res.data.linkSharing);
      // toast.success(res.data.message);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  const handleWhatsappShare = (link) => {
    const message = `Check this Tour Package: ${link}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank"); // opens WhatsApp web or app
  };

  const copyLink = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Link copied to clipboard!");
    } catch (err) {
      toast.error("Failed to copy!", err);
    }
  };

  useEffect(() => {
    fetchClientsDetails();
    fetchItinerary();
  }, []);

  useEffect(() => {
    if (!clientsDetails.length) return;

    getFilteredClients(searchQuery);
  }, [searchQuery, clientsDetails]);

  const tbColumns = [
    { key: "checkbox", label: "" },
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "mobile", label: "Mobile" },
  ];

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        cc: selectedItems,
        _id: itineraryId,
      };

      delete payload.selectedItems;
      delete payload.ccmail;

      console.log(payload);

      const res = await axiosInstance.post(`itinerary/private/email`, payload);

      console.log(res.data);
      toast.success(res.data.message);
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
      <div className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[40px] min-w-0">
        {/* Header */}
        <div className="flex flex-row justify-between items-center min-w-0">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary inline-flex items-center gap-[10px] min-w-0">
            <FaTelegramPlane /> Share
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        {/* Tabs */}
        <div className="flex flex-row w-full justify-between min-w-0">
          <span
            onClick={() => setPrivatly(true)}
            className={`w-[40%] p-[10px] rounded-[10px] cursor-pointer text-center ${ isPrivatly ? "bg-primary text-white" : "bg-secondery" }`}
          >
            SHARE PRIVATELY
          </span>
          <span
            onClick={() => setPrivatly(false)}
            className={`w-[40%] p-[10px] rounded-[10px] cursor-pointer text-center ${ !isPrivatly ? "bg-primary text-white" : "bg-secondery" }`}
          >
            SHARE PUBLICLY
          </span>
        </div>

        {/* Conditional Contents */}
        {isPrivatly ? (
          <form
            onSubmit={handleSubmit(onFormSubmit)}
            className="flex flex-col gap-[30px] min-w-0"
          >
            <span>
              <div className="text-[16px] mb-[16px]">
                Share your itinerary privately via email to specific recipients.
                Recipients will be prompted to create a login in order to view
                this itinerary.
              </div>
              <h2 className="font-outfit font-medium text-[20px]">Clients</h2>
              <p>Select client you would like to email this itinerary to.</p>
            </span>

            {/* 🔍 Search Bar */}
            <div className="flex justify-between items-center mb-[10px] min-w-0">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search client by name, email, or mobile"
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:border-primary"
              />
            </div>

            {/* 📋 Client List */}
            <div className="flex flex-col gap-[10px] min-w-0">
              {filteredClients?.length > 0 ? (
                <TableLayout columns={tbColumns} className={"!max-h-[200px]"}>
                  {filteredClients.map((row) => (
                    <tr key={row._id}>
                      {tbColumns.map((col) => (
                        <td
                          key={col.key}
                          className="text-sm text-text-primary align-top"
                        >
                          {col.key === "checkbox" ? (
                            <input
                              type="checkbox"
                              checked={selectedItems.includes(row.email)}
                              onChange={() => handleCheckbox(row.email)}
                              className="form-checkbox accent-primary"
                            />
                          ) : col.key === "name" ? (
                            <span className="font-outfit text-[16px]">
                              {row.firstName} {row.lastName}
                            </span>
                          ) : (
                            row[col.key]
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </TableLayout>
              ) : (
                <span className="text-gray-400 text-center">
                  No clients found.
                </span>
              )}
            </div>

            {/* CC & Message */}
            <div className="flex flex-col gap-[20px] w-full min-w-0">
              <InputBox
                id="ccmail"
                register={register}
                placeholder="CC Mail"
                className="w-full"
              />
              <InputBox
                id="message"
                label="Add a message"
                register={register}
                placeholder="Enter Message Here"
                className="w-full"
              />
            </div>

            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white justify-center"
            >
              Send
            </Button>
          </form>
        ) : (
          <div className="flex flex-col gap-[30px] min-w-0">
            <h1>
              Activate link to enable the ability to share this itinerary with
              anyone (no sign-in required).
            </h1>
            <div className="flex items-center gap-[8px] min-w-0">
              <input
                type="checkbox"
                checked={linkSharing}
                onChange={() => linkSharingToggle()}
                className="accent-primary"
              />
              <span className="font-outfit text-[16px]">
                Turn on link sharing
              </span>
            </div>
            <span>
              <div className="font-bold mb-[4px] inline-flex items-center justify-between w-full flex-wrap min-w-0">
                With Price (Copy this link)
                <Button
                  onClick={() => handleWhatsappShare(withPriceLink)}
                  className="flex items-center bg-green-200 gap-2 px-3 py-1 rounded min-w-0"
                >
                  <FaWhatsapp /> Tour Package
                </Button>
              </div>
              <div className="flex gap-[8px] items-center rounded-[10px] p-[4px] border-1 border-border-color min-w-0">
                <input
                  type="text"
                  value={withPriceLink}
                  readOnly
                  className="flex-1 bg-transparent p-1 outline-none select-all min-w-0"
                  onFocus={(e) => e.target.select()}
                />
                <Button onClick={() => copyLink(withPriceLink)} className="">
                  <BiCopy />
                </Button>
              </div>
            </span>
            <span>
              <div className="font-bold mb-[4px] inline-flex items-center justify-between w-full flex-wrap min-w-0">
                Without Price (Copy this link)
                <Button
                  onClick={() => handleWhatsappShare(withoutPriceLink)}
                  className="flex items-center bg-green-200 gap-2 px-3 py-1 rounded min-w-0"
                >
                  <FaWhatsapp /> Tour Package
                </Button>
              </div>

              <div className="flex gap-[8px] items-center rounded-[10px] p-[4px] border-1 border-border-color min-w-0">
                <input
                  type="text"
                  value={withoutPriceLink}
                  readOnly
                  className="flex-1 bg-transparent p-1 outline-none select-all min-w-0"
                  onFocus={(e) => e.target.select()}
                />
                <Button
                  onClick={() => copyLink(withoutPriceLink)}
                  className="text-text-secondary"
                >
                  <BiCopy />
                </Button>
              </div>
            </span>
          </div>
        )}
      </div>
    </ModalContainer>
  );
};

const ShareProposal = ({ onChange, proposalId = "", queryId }) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting },
  } = useForm();
  const selectedItems = watch("selectedItems", []); // live watch of selections

  const [isPrivatly, setPrivatly] = useState(true);
  const [filteredClients, setFilteredClients] = useState([]);

  const [clientsDetails, setClientsDetails] = useState([]);

  const [linkSharing, setLinkSharing] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const withPriceLink = `${
    import.meta.env.VITE_FRONTEND_URL
  }query/${queryId}/proposals/${proposalId}/withPrice`;
  const withoutPriceLink = `${
    import.meta.env.VITE_FRONTEND_URL
  }query/${queryId}/proposals/${proposalId}/withoutPrice`;

  const fetchItinerary = async () => {
    try {
      const res = await axiosInstance.get(
        `query/${queryId}/proposals/${proposalId}`
      );

      setLinkSharing(res?.data?.proposal?.itinerary?.linkSharing);
    } catch (error) {
      console.error(error);
      toast.error("Not getting itenry");
    }
  };

  const fetchClientsDetails = async () => {
    try {
      const res = await axiosInstance.get("client/get");

      setClientsDetails(res.data.clients);
    } catch (error) {
      console.error(error);
    }
  };

  const getFilteredClients = (query = "", clients = clientsDetails) => {
    if (!clients) return;

    const lowerQuery = query.toLowerCase();

    const filtered = clients.filter((client) => {
      const fullName = `${client.firstName} ${client.lastName}`.toLowerCase();
      const email = client.email?.toLowerCase() || "";
      const mobile = client.mobile?.toString() || "";

      return (
        fullName.includes(lowerQuery) ||
        email.includes(lowerQuery) ||
        mobile.includes(lowerQuery)
      );
    });

    setFilteredClients(filtered);
  };

  const linkSharingToggle = async () => {
    setLinkSharing(!linkSharing);
    try {
      await axiosInstance.patch(
        `query/${queryId}/proposals/${proposalId}/toggle-link-sharing`
      );
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  const handleWhatsappShare = (link) => {
    const message = `Check this Tour Package: ${link}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank"); // opens WhatsApp web or app
  };

  const copyLink = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Link copied to clipboard!");
    } catch (err) {
      toast.error("Failed to copy!", err);
    }
  };

  const handleCheckbox = (email) => {
    const newSelected = selectedItems.includes(email)
      ? selectedItems.filter((item) => item !== email)
      : [...selectedItems, email];

    setValue("selectedItems", newSelected, { shouldValidate: true });
  };

  useEffect(() => {
    fetchClientsDetails();
    fetchItinerary();
  }, []);

  useEffect(() => {
    if (!clientsDetails.length) return;

    getFilteredClients(searchQuery);
  }, [searchQuery, clientsDetails]);

  const tbColumns = [
    { key: "checkbox", label: "" },
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "mobile", label: "Mobile" },
  ];

  const onFormSubmit = async (data) => {
    try {
      const tempCcArr = data.ccmail?.split(",");

      const payload = {
        ...data,

        cc: [...selectedItems, ...tempCcArr],
        proposalId: proposalId,
        _id: queryId,
      };
      delete payload.selectedItems;
      delete payload.ccmail;

      const res = await axiosInstance.post(
        `query/proposals/private/email`,
        payload
      );

      toast.success(res.data.message);
      // onChange();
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
      <div className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[40px] min-w-0">
        {/* Header */}
        <div className="flex flex-row justify-between items-center min-w-0">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary inline-flex items-center gap-[10px] min-w-0">
            <FaTelegramPlane /> Share
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        {/* Tabs */}
        <div className="flex flex-row w-full justify-between min-w-0">
          <span
            onClick={() => setPrivatly(true)}
            className={`w-[40%] p-[10px] rounded-[10px] cursor-pointer text-center ${ isPrivatly ? "bg-primary text-white" : "bg-secondery" }`}
          >
            SHARE PRIVATELY
          </span>
          <span
            onClick={() => setPrivatly(false)}
            className={`w-[40%] p-[10px] rounded-[10px] cursor-pointer text-center ${ !isPrivatly ? "bg-primary text-white" : "bg-secondery" }`}
          >
            SHARE PUBLICLY
          </span>
        </div>

        {/* Conditional Contents */}
        {isPrivatly ? (
          <form
            onSubmit={handleSubmit(onFormSubmit)}
            className="flex flex-col gap-[30px] min-w-0"
          >
            <span>
              <div className="text-[16px] mb-[16px]">
                Share your itinerary privately via email to specific recipients.
                Recipients will be prompted to create a login in order to view
                this itinerary.
              </div>
              <h2 className="font-outfit font-medium text-[20px]">Clients</h2>
              <p>Select client you would like to email this itinerary to.</p>
            </span>

            {/* 🔍 Search Bar */}
            <div className="flex justify-between items-center mb-[10px] min-w-0">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search client by name, email, or mobile"
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:border-primary"
              />
            </div>

            {/* 📋 Client List */}

            <div className="flex flex-col gap-[10px] min-w-0">
              {filteredClients?.length > 0 ? (
                <TableLayout columns={tbColumns} className={"!max-h-[200px]"}>
                  {filteredClients.map((row) => (
                    <tr key={row._id}>
                      {tbColumns.map((col) => (
                        <td
                          key={col.key}
                          className="text-sm text-text-primary align-top"
                        >
                          {col.key === "checkbox" ? (
                            // <input
                            //   type="checkbox"
                            //   value={row?.email} // 👈 this sets the value to the ID
                            //   {...register("selectedItems")} // 👈 this connects it to react-hook-form
                            //   className="form-checkbox accent-primary"
                            // />
                            <input
                              type="checkbox"
                              checked={selectedItems.includes(row.email)}
                              onChange={() => handleCheckbox(row.email)}
                              className="form-checkbox accent-primary"
                            />
                          ) : col.key === "name" ? (
                            <span className="font-outfit text-[16px]">
                              {row.firstName} {row.lastName}
                            </span>
                          ) : (
                            row[col.key]
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </TableLayout>
              ) : (
                <span className="text-gray-400 text-center">
                  No clients found.
                </span>
              )}
            </div>

            {/* CC & Message */}
            <div className="flex flex-col gap-[20px] w-full min-w-0">
              <InputBox
                id="ccmail"
                register={register}
                placeholder="CC Mail"
                className="w-full"
                type="email"
                multiple={true}
              />
              <InputBox
                id="message"
                label="Add a message"
                register={register}
                placeholder="Enter Message Here"
                className="w-full"
              />
            </div>

            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white justify-center"
            >
              Send
            </Button>
          </form>
        ) : (
          <div className="flex flex-col gap-[30px] min-w-0">
            <h1>
              Activate link to enable the ability to share this itinerary with
              anyone (no sign-in required).
            </h1>
            <div className="flex items-center gap-[8px] min-w-0">
              <input
                type="checkbox"
                checked={linkSharing}
                onChange={() => linkSharingToggle()}
                className="accent-primary"
              />
              <span className="font-outfit text-[16px]">
                Turn on link sharing
              </span>
            </div>
            <span>
              <div className="font-bold mb-[4px] inline-flex items-center justify-between w-full flex-wrap min-w-0">
                With Price (Copy this link)
                <Button
                  onClick={() => handleWhatsappShare(withPriceLink)}
                  className="flex items-center bg-green-200 gap-2 px-3 py-1 rounded min-w-0"
                >
                  <FaWhatsapp /> Tour Package
                </Button>
              </div>
              <div className="flex gap-[8px] items-center rounded-[10px] p-[4px] border-1 border-border-color min-w-0">
                <input
                  type="text"
                  value={withPriceLink}
                  readOnly
                  className="flex-1 bg-transparent p-1 outline-none select-all min-w-0"
                  onFocus={(e) => e.target.select()}
                />
                <Button onClick={() => copyLink(withPriceLink)} className="">
                  <BiCopy />
                </Button>
              </div>
            </span>
            <span>
              <div className="font-bold mb-[4px] inline-flex items-center justify-between w-full flex-wrap min-w-0">
                Without Price (Copy this link)
                <Button
                  onClick={() => handleWhatsappShare(withoutPriceLink)}
                  className="flex items-center bg-green-200 gap-2 px-3 py-1 rounded min-w-0"
                >
                  <FaWhatsapp /> Tour Package
                </Button>
              </div>

              <div className="flex gap-[8px] items-center rounded-[10px] p-[4px] border-1 border-border-color min-w-0">
                <input
                  type="text"
                  value={withoutPriceLink}
                  readOnly
                  className="flex-1 bg-transparent p-1 outline-none select-all min-w-0"
                  onFocus={(e) => e.target.select()}
                />
                <Button
                  onClick={() => copyLink(withoutPriceLink)}
                  className="text-text-secondary"
                >
                  <BiCopy />
                </Button>
              </div>
            </span>
          </div>
        )}
      </div>
    </ModalContainer>
  );
};

export { ShareItinerary, ShareProposal };
