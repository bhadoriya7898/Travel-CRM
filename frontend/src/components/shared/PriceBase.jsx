/* eslint-disable no-unused-vars */
import { useEffect, useState, useCallback, useMemo } from "react";
import { useForm } from "react-hook-form";
import { RiEditLine } from "react-icons/ri";
import Button from "../../components/ui/Button.jsx";
import InputBox from "../../components/ui/InputBox.jsx";
import Selector from "../../components/ui/Selector.jsx";
import TableLayout from "../../layout/TableLayout.jsx";
import {
  accommodation,
  activity,
  flight,
  insurance,
  meal,
  transport,
} from "../../utils/ititneraryIcons.js";
import { daysFromDate } from "../../utils/daysFromDate.js";
import { toast } from "react-toastify";
import axiosInstance from "../../utils/axiosInstance";

const iconsList = {
  accommodation,
  activity,
  transport,
  flight,
  insurance,
  meal,
};

const tbColumns = [
  { key: "icon", label: "" },
  { key: "item", label: "Item" },
  { key: "type", label: "Type" },
  { key: "net", label: "Net (₹)", align: "right", isNumeric: true },
  { key: "markup", label: "Markup %", align: "right", isNumeric: true },
  { key: "gross", label: "Gross (₹)", align: "right", isNumeric: true },
  { key: "Edit", label: "Edit", align: "center" },
];

const totalTbColumns = [
  { key: "category", label: "Service" },
  { key: "totalNet", label: "Price (₹)", align: "right", isNumeric: true },
  { key: "totalMarkupValue", label: "Markup (₹)", align: "right", isNumeric: true },
  { key: "tax", label: "Tax (₹)", align: "right", isNumeric: true },
  { key: "discount", label: "Discount (₹)", align: "right", isNumeric: true },
  { key: "total", label: "Total (₹)", align: "right", isNumeric: true },
];

const serviceOptions = [
  { label: "Accommodation", value: "accommodation" },
  { label: "Activity", value: "activity" },
  { label: "Transport", value: "transport" },
  { label: "Flight", value: "flight" },
  { label: "Insurance", value: "insurance" },
  { label: "All", value: "all" },
];

const PriceBase = ({
  fetchItineraryData,
  dataId,
  queryId,
  services,
  EditPriceComponent,
}) => {
  const {
    register,
    control,
    setValue,
    reset,
    getValues,
    watch,
    formState: { isSubmitting },
  } = useForm();

  const selectedTaxId = watch("taxId");
  const taxServiceType = watch("taxServiceType");
  const discountServiceType = watch("discountServiceType");

  const [itinerariesDetails, setItinerariesDetails] = useState(null);
  const [filteredItemsData, setFilterItemsData] = useState([]);
  const [extraMarkup, setExtraMarkup] = useState(0);

  // Separate toggles
  const [showTaxForm, setShowTaxForm] = useState(false);
  const [showDiscountForm, setShowDiscountForm] = useState(false);

  const [addExtraMarkup, setAddExtraMarkup] = useState(false);
  const [categoryWiseData, setCategoryWiseData] = useState([]);
  const [editCategory, setEditCategory] = useState({
    isEditing: false,
    data: null,
    category: null,
  });

  // Tax State
  const [availableTaxes, setAvailableTaxes] = useState([]);

  const filterItemsFromPricing = useCallback(() => {
    if (!itinerariesDetails?.pricing) return;

    const pricingItems = [];

    itinerariesDetails.pricing.forEach((pricingItem) => {
      const { category, itemList } = pricingItem;

      itinerariesDetails.build.forEach((dayData) => {
        const items = dayData[category] || [];
        items.forEach((item) => {
          if (
            itemList.some(
              (itemId) => itemId?.$oid === item._id?.$oid || itemId === item._id
            )
          ) {
            const displayItem = {
              ...item,
              service: category,
              category: category,
              day: dayData.day,
              net: item.net || 0,
              gross: item.gross || 0,
              markup: item.markup || 0,
            };
            pricingItems.push(displayItem);
          }
        });
      });
    });
    setFilterItemsData(
      pricingItems.sort((a, b) => new Date(a.day) - new Date(b.day))
    );
  }, [itinerariesDetails]);

  const calculateCategoryTotals = useCallback(
    (items) => {
      if (!itinerariesDetails?.pricing) return;

      const data = itinerariesDetails.pricing.map((priceItem) => {
        const p = priceItem.price || {};
        return {
          category: priceItem.category,
          totalNet: p.totalNet || 0,
          totalMarkupValue: p.totalMarkupValue || 0,
          totalGross: p.totalGross || 0,
          discount: p.discount || 0,
          tax: p.tax || 0,
          total: p.total || 0,
        };
      });

      setCategoryWiseData(data);
    },
    [itinerariesDetails]
  );

  const fetchItinerary = useCallback(async () => {
    try {
      const data = await fetchItineraryData(dataId, queryId);
      setItinerariesDetails(data);
      setExtraMarkup(data?.priceDetails?.extraMarkup || 0);
      setValue("extraMarkup", data?.priceDetails?.extraMarkup || 0);
    } catch (error) {
      console.error(error);
      toast.error("Not getting itinerary");
    }
  }, [dataId, queryId, fetchItineraryData, setValue]);

  const handleExtraMarkup = useCallback(
    async (e) => {
      e.preventDefault();
      const data = getValues();
      const extraMarkupVal = Number(data.extraMarkup) || 0;

      try {
        const payload = { extraMarkup: extraMarkupVal };
        const res = await services.updateExtraMarkup(payload);

        if (res.data.success) {
          toast.success("Extra markup updated");
          setExtraMarkup(extraMarkupVal);
          fetchItinerary();
          setAddExtraMarkup(false);
        }
      } catch (err) {
        toast.error("Failed to update markup");
      }
    },
    [getValues, services, fetchItinerary]
  );

  const handleApplyTax = async (e) => {
    e.preventDefault();
    const data = getValues();
    const type = data.taxServiceType;
    const taxId = data.taxId;

    if (!type || !taxId) {
      toast.error("Please select service and tax");
      return;
    }

    const selectedTaxOption = availableTaxes.find((tax) => tax.value === taxId);

    if (!selectedTaxOption) {
      toast.error("Selected tax not found");
      return;
    }

    try {
      const payload = {
        type,
        tax: selectedTaxOption.fullObject,
        action: "apply_tax",
      };

      const res = await services.updateTaxAndDiscount(payload);

      if (res.data.success) {
        toast.success("Tax applied successfully");
        setShowTaxForm(false);
        reset();
        fetchItinerary();
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error updating tax");
    }
  };

  const handleApplyDiscount = async (e) => {
    e.preventDefault();
    const data = getValues();
    const type = data.discountServiceType;
    const discount = Number(data.discountPercentage);

    if (!type) {
      toast.error("Please select service");
      return;
    }

    try {
      const payload = {
        type,
        discountPercentage: discount,
        action: "apply_discount",
      };

      const res = await services.updateTaxAndDiscount(payload);

      if (res.data.success) {
        toast.success("Discount applied successfully");
        setShowDiscountForm(false);
        fetchItinerary();
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error updating discount");
    }
  };

  const totalOfServices = useMemo(
    () =>
      categoryWiseData
        .reduce((sum, cat) => sum + (cat.total || 0), 0)
        .toFixed(2),
    [categoryWiseData]
  );

  const finalPrice = useMemo(
    () => (Number(totalOfServices) + Number(extraMarkup || 0)).toFixed(2),
    [totalOfServices, extraMarkup]
  );

  useEffect(() => {
    filterItemsFromPricing();
  }, [filterItemsFromPricing]);

  useEffect(() => {
    fetchItinerary();
  }, [fetchItinerary]);

  useEffect(() => {
    calculateCategoryTotals(filteredItemsData);
  }, [filteredItemsData, calculateCategoryTotals]);

  useEffect(() => {
    if (itinerariesDetails && itinerariesDetails.branch) {
      const fetchTaxes = async () => {
        try {
          const res = await axiosInstance.get("admin-settings/tax/get");
          const allTaxes = res.data.taxes || [];

          const branchTaxes = itinerariesDetails.branch
            ? allTaxes.filter(
              (t) =>
                t.branch?._id === itinerariesDetails.branch ||
                t.branch === itinerariesDetails.branch
            )
            : allTaxes;

          const options = branchTaxes.map((tax) => ({
            label: `${tax.name} (${tax.percentage}%)`,
            value: tax._id,
            percentage: tax.percentage,
            fullObject: tax,
          }));
          setAvailableTaxes(options);
        } catch (error) {
          console.error("Error fetching taxes", error);
        }
      };
      fetchTaxes();
    }
  }, [itinerariesDetails]);

  useEffect(() => {
    if (selectedTaxId) {
      const tax = availableTaxes.find((t) => t.value === selectedTaxId);
      if (tax) {
        setValue("taxPercentage", tax.percentage);
      }
    }
  }, [selectedTaxId, availableTaxes, setValue]);

  useEffect(() => {
    if (
      showTaxForm &&
      taxServiceType &&
      itinerariesDetails?.pricing &&
      availableTaxes.length > 0
    ) {
      if (taxServiceType === "all") {
        setValue("taxId", "");
        setValue("taxPercentage", "");
      } else {
        const pricingItem = itinerariesDetails.pricing.find(
          (p) => p.category === taxServiceType
        );

        const appliedTaxId = pricingItem?.price?.taxDetails?._id;

        if (appliedTaxId) {
          setValue("taxId", appliedTaxId);
          setValue("taxPercentage", pricingItem.price.taxPercentage || 0);
        } else {
          setValue("taxId", "");
          setValue("taxPercentage", "");
        }
      }
    }
  }, [
    taxServiceType,
    showTaxForm,
    itinerariesDetails,
    availableTaxes,
    setValue,
  ]);

  useEffect(() => {
    if (
      showDiscountForm &&
      discountServiceType &&
      itinerariesDetails?.pricing
    ) {
      if (discountServiceType === "all") {
        setValue("discountPercentage", 0);
      } else {
        const pricingItem = itinerariesDetails.pricing.find(
          (p) => p.category === discountServiceType
        );
        const existingDiscount = pricingItem?.price?.discountPercentage || 0;

        setValue("discountPercentage", existingDiscount);
      }
    }
  }, [discountServiceType, showDiscountForm, itinerariesDetails, setValue]);

  return (
    <>
      <div className="flex flex-col gap-10 p-8 rounded-2xl border border-gray-200 bg-white w-full">
        <header className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
          <h1 className="text-3xl font-semibold font-outfit text-gray-900">
            {itinerariesDetails?.itineraryName}{" "}
            {itinerariesDetails?.startDate &&
              itinerariesDetails?.endDate &&
              `- ${daysFromDate(
                itinerariesDetails.startDate,
                itinerariesDetails.endDate
              )} Days & ${daysFromDate(
                itinerariesDetails.startDate,
                itinerariesDetails.endDate
              ) - 1
              } Nights`}
          </h1>
          <h2 className="capitalize text-lg text-gray-700">
            {itinerariesDetails?.destinations?.join(", ")} - Adult:{" "}
            {itinerariesDetails?.adult} | Child: {itinerariesDetails?.child}
          </h2>
        </header>

        {/* Detailed Items Table */}
        <TableLayout columns={tbColumns}>
          {filteredItemsData.map((row) => (
            <tr
              key={row._id?.$oid || row._id}
              className="h-[40px] rounded-lg capitalize"
            >
              {tbColumns.map((col) => (
                <td key={col.key} className={`text-sm text-gray-700 ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'}`}>
                  {col.key === "icon" ? (
                    <div className="bg-primary/15 text-primary w-8 h-8 flex items-center justify-center rounded-lg mx-auto">
                      {(() => {
                        const IconComponent =
                          iconsList[row.category || row.service];
                        return IconComponent ? (
                          <IconComponent size={20} />
                        ) : null;
                      })()}
                    </div>
                  ) : col.key === "item" ? (
                    <span className="flex flex-col items-center">
                      <h1>{row?.name}</h1>
                      <h3 className="text-xs lowercase">{row?.day}</h3>
                    </span>
                  ) : col.key === "type" ? (
                    row[col.key] || row.type || "N/A"
                  ) : col.key === "Edit" ? (
                    <Button
                      className="bg-white p-1 text-primary hover:bg-primary hover:text-white transition rounded"
                      onClick={() =>
                        setEditCategory({
                          isEditing: true,
                          data: row,
                          category: row.service,
                        })
                      }
                      aria-label={`Edit ${row.name}`}
                    >
                      <RiEditLine size={20} />
                    </Button>
                  ) : (
                    Number(row[col.key] || 0).toFixed(2)
                  )}
                </td>
              ))}
            </tr>
          ))}
        </TableLayout>

        {/* Summary Table */}
        <TableLayout columns={totalTbColumns}>
          {categoryWiseData.map((row, index) => (
            <tr
              key={`${row.category}-${index}`}
              className="h-[40px] rounded-lg text-gray-700"
            >
              {totalTbColumns.map((col) => (
                <td
                  key={col.key}
                  className={`text-sm text-gray-700 px-2 capitalize ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'}`}
                >
                  <p>
                    {typeof row[col.key] === "number"
                      ? row[col.key].toFixed(2)
                      : row[col.key]}
                  </p>
                </td>
              ))}
            </tr>
          ))}
        </TableLayout>

        <div className="flex flex-col items-end gap-4">
          <div className="flex gap-4">
            {/* TOGGLE TAX FORM */}
            <Button
              onClick={() => {
                setShowTaxForm(!showTaxForm);
                setShowDiscountForm(false);
                setAddExtraMarkup(false);
              }}
              className={`px-4 py-2 rounded shadow-sm ${showTaxForm
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-900"
                }`}
            >
              + Add Tax
            </Button>

            {/* TOGGLE DISCOUNT FORM */}
            <Button
              onClick={() => {
                setShowDiscountForm(!showDiscountForm);
                setShowTaxForm(false);
                setAddExtraMarkup(false);
              }}
              className={`px-4 py-2 rounded shadow-sm ${showDiscountForm
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-900"
                }`}
            >
              + Add Discount
            </Button>

            {/* TOGGLE EXTRA MARKUP FORM */}
            <Button
              onClick={() => {
                setAddExtraMarkup(!addExtraMarkup);
                setShowTaxForm(false);
                setShowDiscountForm(false);
              }}
              className={`px-4 py-2 rounded shadow-sm ${addExtraMarkup
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-900"
                }`}
            >
              + Extra Markup
            </Button>
          </div>

          {/* 1. TAX FORM */}
          {showTaxForm && (
            <form
              onSubmit={handleApplyTax}
              className="flex gap-4 flex-wrap bg-gray-50 p-4 rounded-lg border border-gray-200 w-full md:w-auto justify-end"
            >
              <Selector
                control={control}
                id="taxServiceType"
                label="Apply To"
                register={register}
                setValue={setValue}
                options={serviceOptions}
                className="!w-[200px]"
                required
              />
              <Selector
                control={control}
                id="taxId"
                label="Select Tax"
                register={register}
                setValue={setValue}
                options={availableTaxes}
                className="!w-[200px]"
                required
              />

              <div className="flex items-end">
                <Button
                  loading={isSubmitting}
                  type="submit"
                  className="bg-primary text-white h-[40px]"
                >
                  Apply Tax
                </Button>
              </div>
            </form>
          )}

          {/* 2. DISCOUNT FORM */}
          {showDiscountForm && (
            <form
              onSubmit={handleApplyDiscount}
              className="flex gap-4 flex-wrap bg-gray-50 p-4 rounded-lg border border-gray-200 w-full md:w-auto justify-end"
            >
              <Selector
                control={control}
                id="discountServiceType"
                label="Apply To"
                register={register}
                setValue={setValue}
                options={serviceOptions}
                className="!w-[200px]"
                required
              />
              <InputBox
                id="discountPercentage"
                label="Discount %"
                register={register}
                type="number"
                defaultValue={0}
                registerOptions={{
                  required: "Discount percentage is required !",
                  valueAsNumber: true,
                }}
                className="!w-[100px]"
              />
              <div className="flex items-end">
                <Button
                  loading={isSubmitting}
                  type="submit"
                  className="bg-primary text-white h-[40px]"
                >
                  Apply Discount
                </Button>
              </div>
            </form>
          )}

          {/* 3. EXTRA MARKUP FORM */}
          {addExtraMarkup && (
            <form
              onSubmit={handleExtraMarkup}
              className="flex gap-4 flex-wrap bg-gray-50 p-4 rounded-lg border border-gray-200 w-full md:w-auto justify-end"
            >
              <InputBox
                id="extraMarkup"
                register={register}
                label="Extra Markup (₹)"
                placeholder="1000"
                className="!w-[200px]"
              />
              <div className="flex items-end">
                <Button
                  loading={isSubmitting}
                  type="submit"
                  className="bg-primary text-white h-[40px]"
                >
                  Save
                </Button>
              </div>
            </form>
          )}

          <div className="text-right max-w-md space-y-2 font-outfit text-gray-900 mt-4">
            <p className="text-lg font-semibold">
              Total of Services: ₹{totalOfServices}
            </p>
            <p className="text-lg font-medium text-gray-600">
              Extra Markup: ₹{Number(extraMarkup || 0).toFixed(2)}
            </p>
            <p className="text-xl font-bold text-primary">
              Final Price: ₹{finalPrice}
            </p>
          </div>
        </div>
      </div>

      {editCategory.isEditing && (
        <EditPriceComponent
          onClose={() =>
            setEditCategory({ isEditing: false, data: null, category: null })
          }
          services={services}
          onSubmitSuccess={() => fetchItinerary()}
          defaultData={editCategory.data}
          category={editCategory.category}
        />
      )}
    </>
  );
};

export default PriceBase;
