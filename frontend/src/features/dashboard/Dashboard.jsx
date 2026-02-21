import { useState } from "react";
import DashboardGreeting from "../../components/majorComponent/DashboardGreeting";
import PushNotification from "../../components/majorComponent/PushNotification.jsx";
import SubscriptionCountdown from "./components/SubscriptionCountdown.jsx";
import BranchSelector from "../../components/ui/BranchSelector.jsx";
import Button from "../../components/ui/Button.jsx";
import CityClock from "../../components/minorComponent/CityClock.jsx";
import { useSelector } from "react-redux";
import { useDashboardData } from "./hooks/useDashboardData";
import SummaryCardsRow from "./components/SummaryCardsRow";
import QueryStatsCardsRow from "./components/QueryStatsCardsRow";
import YearlyQueriesChart from "./components/YearlyQueriesChart";
import FollowupsCard from "./components/FollowupsCard";
import PaymentCollectionTable from "./components/PaymentCollectionTable";
import QueriesByStatusCard from "./components/QueriesByStatusCard";
import TodayToursTable from "./components/TodayToursTable";
import SalesRepsTable from "./components/SalesRepsTable";
import TopLeadSourcesTable from "./components/TopLeadSourcesTable";
import WeatherClocksRow from "./components/WeatherClocksRow";
import TopDestinationsRow from "./components/TopDestinationsRow";
import FinanceReportCardList from "./components/FinanceReportCardList";
import FinanceYearSummaryRow from "./components/FinanceYearSummaryRow";
import CompanySelector from "../../components/ui/CompanySelector.jsx";

const Dashboard = () => {
  const [selectedBranch, setSelectedBranch] = useState();
  const [selectedCompany, setSelectedCompany] = useState();
  const { user, dashboardDetails, chartData, chartOptions, formattedDate } =
    useDashboardData(selectedBranch);


  const queriesColumns = [
    { key: "queryId", label: "Query ID" },
    { key: "amount", label: "Amount" },
    { key: "status", label: "Status" },
  ];

  const hasChartData =
    dashboardDetails?.queryChart &&
    Object.keys(dashboardDetails.queryChart).length > 0;

  return (
    <div className="flex flex-col gap-[20px]">
      <PushNotification />
      <SubscriptionCountdown subscription={dashboardDetails?.subscription} />

      <section className="flex flex-col gap-[20px]">

  {/* SUPER ADMIN */}
  {user?.userType === "superAdmin" && (
    <>
      <CompanySelector
        className="!w-[200px]"
        selectedCompany={selectedCompany}
        setSelectedCompany={setSelectedCompany}
      />

      {selectedCompany && (
        <BranchSelector
          className="!w-[200px]"
          selectedCompany={selectedCompany}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
        />
      )}
    </>
  )}

  {/* ADMIN */}
  {user?.userType === "admin" && (
    <BranchSelector
      className="!w-[200px]"
      selectedBranch={selectedBranch}
      setSelectedBranch={setSelectedBranch}
    />
  )}

  <DashboardGreeting />
  <SummaryCardsRow />
</section>


      <section className="flex flex-col gap-[20px]">
        <QueryStatsCardsRow
          dashboardDetails={dashboardDetails}
          formattedDate={formattedDate}
        />
        <YearlyQueriesChart
          chartData={chartData}
          chartOptions={chartOptions}
          hasData={hasChartData}
        />
      </section>

      <section className="flex flex-col  gap-[40px] justify-between flex-wrap w-full">
        <div className="flex flex-col md:flex-row gap-[20px] justify-between flex-wrap w-full ">
          <FollowupsCard followups={dashboardDetails?.followups} />
          <PaymentCollectionTable
            rows={dashboardDetails?.paymentCollection}
            columns={queriesColumns}
          />
          <QueriesByStatusCard
            queriesByStatus={dashboardDetails?.queriesByStatus}
          />
        </div>

        <div className="flex flex-col md:flex-row gap-[20px] justify-between flex-wrap w-full">
          <TodayToursTable rows={dashboardDetails?.todayTours} />
          <SalesRepsTable rows={dashboardDetails?.salesRep} />
          <TopLeadSourcesTable rows={dashboardDetails?.topLeadSources} />
        </div>
      </section>

      <WeatherClocksRow
        weatherSettings={dashboardDetails?.weatherSettings}
        CityClock={CityClock}
      />

      <TopDestinationsRow
        destinations={dashboardDetails?.topDestinations}
        Button={Button}
      />

      <section className="flex flex-col gap-[42px] p-[20px] rounded-[20px] border-1 border-border-color w-full bg-white">
        <FinanceReportCardList finances={dashboardDetails?.finances} />
        <FinanceYearSummaryRow finances={dashboardDetails?.finances} />
      </section>
    </div>
  );
};

export default Dashboard;
