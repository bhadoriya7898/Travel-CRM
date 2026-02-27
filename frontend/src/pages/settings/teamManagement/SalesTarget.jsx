import { useEffect, useState } from "react";
import Button from "../../../components/ui/Button";
import TableLayout from "../../../layout/TableLayout";
import axiosInstance from "../../../utils/axiosInstance";
import { RiEditLine } from "react-icons/ri";
import Selector from "../../../components/ui/Selector";
import { useForm, useWatch } from "react-hook-form";
import InputBox from "../../../components/ui/InputBox";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SalesTarget = () => {
  const { userId } = useParams();
  const {
    register,
    control,
    setValue,
    watch,
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();
  const selectedYear = watch("year");
  // const yearValue = useWatch({ control, name: "year" });
  const [userData, setUserData] = useState(null);
  const [salesData, setSalesData] = useState();
  const [totals, setTotals] = useState();

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 10 }, (_, i) => {
    const year = currentYear + i;
    return { label: year.toString(), value: year.toString() }; // value is number
  });

  // const [selectedYear, setSelectedYear] = useState(currentYear);

  const fetchSalesData = async () => {
    try {
      const res = await axiosInstance.get(
        `/admin-settings/sales-target/get?year=${
          selectedYear || currentYear
        }&user=${userId}`
      );

      setUserData(res?.data?.userFound);

      const fullYearRecord = normalizeRecord(res?.data?.salesTarget?.record);
      setSalesData(fullYearRecord);
      console.log(fullYearRecord);

      // ✅ 2. Efficiently set form values
      const defaultFormValues = {};
      fullYearRecord.forEach((item) => {
        defaultFormValues[`targetAmount-${item.month}`] = item.targetAmount;
        defaultFormValues[`incentive-${item.month}`] = item.incentive;
      });
      defaultFormValues.year = selectedYear;
      console.log(defaultFormValues);
      reset(defaultFormValues); // 🔥 single call to populate all
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const normalizeRecord = (records = []) => {
    return months.map((month) => {
      const existing = records.find((r) => r.month === month);
      return (
        existing || {
          month,
          targetAmount: 0,
          query: 0,
          confirmed: 0,
          followup: 0,
          lost: 0,
          revenue: 0,
          profit: 0,
          achieved: 0,
          incentive: 0,
        }
      );
    });
  };

  const calculateTotals = (data) => {
    if (!data) return;

    const totalObj = {
      targetAmount: 0,
      incentive: 0,
      query: 0,
      followup: 0,
      confirmed: 0,
      lost: 0,
      revenue: 0,
      profit: 0,
      achieved: 0,
      progress: 0,
    };

    data.forEach((row) => {
      Object.keys(totalObj).forEach((key) => {
        totalObj[key] += Number(row[key]) || 0;
      });
    });

    setTotals(totalObj);
  };

  // useEffect(() => {
  //   setSelectedYear(watch("year"));
  // }, [watch("year")]);

  useEffect(() => {
    if (!selectedYear) return;
    fetchSalesData();
  }, [selectedYear]);

  useEffect(() => {
    if (!salesData || salesData.length === 0) return;
    calculateTotals(salesData);
  }, [salesData]);

  const tbColumns = [
    { key: "month", label: "Month" },
    { key: "targetAmount", label: "Target Amount (₹)" },
    { key: "query", label: "Query" },
    { key: "followup", label: "Follow Up" },
    { key: "confirmed", label: "Confirmed" },
    { key: "lost", label: "Lost" },
    { key: "revenue", label: "Revenue (₹)" },
    { key: "profit", label: "Profit (₹)" },
    { key: "achieved", label: "Achieved (%)" },
    { key: "progress", label: "Progress" },
    { key: "incentive", label: "Incentive (%)" },
  ];

  const onFormSubmit = async (data) => {
    const payload = {
      ...data,
      user: userId,
    };
    console.log(payload);
    try {
      const res = await axiosInstance.post(
        `/admin-settings/sales-target/create`,
        payload
      );
      toast.success(res.data.message);
      console.log(res);
      fetchSalesData();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <div className="flex flex-wrap w-full justify-between items-center mb-4 gap-[20px] min-w-0">
        <h1 className="font-outfit font-semibold text-[24px] text-text-primary">
          Update Sales Target - {`${userData?.firstName} ${userData?.lastName}`}
        </h1>

        <Selector
          control={control}
          id={"year"}
          register={register}
          setValue={setValue}
          options={yearOptions}
          className={"!w-full  "}
          required
        />
      </div>
      <form onSubmit={handleSubmit(onFormSubmit)}>
        <TableLayout columns={tbColumns}>
          {salesData?.map((row, i) => (
            <tr key={row.id} className="h-[30px] rounded-lg capitallise">
              {tbColumns.map((col) => (
                <td
                  key={col.key}
                  className="text-sm text-text-primary align-center"
                >
                  {col.key === "month" ? (
                    <h1>{`${months[i]} ${selectedYear} `}</h1>
                  ) : col.key === "targetAmount" ? (
                    <InputBox
                      label=""
                      id={`targetAmount-${row?.month}`}
                      register={register}
                      type="number"
                      placeholder="0"
                      className={"!min-w-[100px]"}
                      bg="bg-white"
                      required
                      min={0}
                    />
                  ) : col.key === "incentive" ? (
                    <InputBox
                      label=""
                      id={`incentive-${row?.month}`}
                      register={register}
                      type="number"
                      placeholder="0"
                      className={"!min-w-[100px]"}
                      bg="bg-white"
                      min={0}
                      required
                    />
                  ) : col.key === "achieved" ? (
                    <h1>{row?.achieved}%</h1>
                  ) : col.key === "progress" ? (
                    <div className="w-[100px] bg-gray-500/20 h-4 rounded-[20px]">
                      <div
                        className="bg-primary rounded-[20px] text-center h-full"
                        style={{ width: `${row?.achieved}%` }}
                      ></div>
                    </div>
                  ) : (
                    row[col.key]
                  )}
                </td>
              ))}
            </tr>
          ))}

          <tr className="h-[30px] font-bold">
            {tbColumns?.map((col) => (
              <td key={col.key} className="text-sm text-text-primary align-top">
                {col.key === "targetAmount"
                  ? "Total"
                  : [
                      "query",
                      "followup",
                      "confirmed",
                      "lost",
                      "revenue",
                      "profit",
                      "achieved",
                      "progress",
                    ].includes(col.key)
                  ? totals?.[col.key] || 0
                  : ""}
              </td>
            ))}
          </tr>
        </TableLayout>

        <div className="flex w-full justify-end gap-[20px] mt-[40px] min-w-0">
          <Button className="">Cancle</Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-white"
          >
            Save
          </Button>
        </div>
      </form>
    </>
  );
};

export default SalesTarget;
