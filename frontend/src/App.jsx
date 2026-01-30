import "animate.css";
import { lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import AuthWrapper from "./components/minorComponent/AuthWrapper.jsx";
import Loader from "./components/minorComponent/Loader.jsx";
import Toast from "./components/toast/Toast.jsx";
import ItineraryLayout from "./layout/ItineraryLayout.jsx";
import MainLayout from "./layout/MainLayout.jsx";
import ProposalLayout from "./layout/ProposalLayout.jsx";
import SettingLayout from "./layout/SettingsLayout.jsx";
import ViewItinerary from "./pages/ViewItinerary.jsx";
import EmailTemplates from "./features/settings/adminSettings/EmailTemplates.jsx";
import EditEmailTemplate from "./features/settings/adminSettings/EditEmailTemplate.jsx";

const Dashboard = lazy(() => import("./features/dashboard/Dashboard.jsx"));
const Expenses = lazy(() => import("./pages/Expenses.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const Profile = lazy(() => import("./pages/Profile.jsx"));
const Clients = lazy(() => import("./features/client/Clients.jsx"));
const ClientAccount = lazy(() => import("./features/client/ClientAccount.jsx"));
const Agents = lazy(() => import("./features/agent/Agents.jsx"));
const AgentAccount = lazy(() => import("./features/agent/AgentAccount.jsx"));
const Corporate = lazy(() => import("./features/corporate/Corporates.jsx"));
const CorporateAccount = lazy(() =>
  import("./features/corporate/CorporateAccount.jsx")
);
const Queries = lazy(() => import("./features/query/Queries.jsx"));
const QueryDetails = lazy(() => import("./features/query/QueryDetails.jsx"));
const InsertProposal = lazy(() =>
  import("./features/query/InsertProposal.jsx")
);
const Itineraries = lazy(() => import("./features/itinerary/Itineraries.jsx"));
const ItineraryBuild = lazy(() =>
  import("./features/itinerary/ItineraryBuild.jsx")
);
const ItineraryPrice = lazy(() =>
  import("./features/itinerary/ItineraryPrice.jsx")
);
const ItineraryFinal = lazy(() =>
  import("./features/itinerary/ItineraryFinal.jsx")
);
const ProfitLossReport = lazy(() =>
  import("./features/reports/ProfitLossReport.jsx")
);
const AttendanceReport = lazy(() =>
  import("./features/reports/AttendanceReport.jsx")
);
const NotesReport = lazy(() => import("./features/reports/NotesReport.jsx"));
const CollectionReport = lazy(() =>
  import("./features/reports/CollectionReport.jsx")
);
const ToursReport = lazy(() => import("./features/reports/ToursReport.jsx"));
const TasksFollowupsReport = lazy(() =>
  import("./features/reports/TasksFollowupsReport.jsx")
);
const MISReport = lazy(() => import("./features/reports/MISReport.jsx"));
const ProposalBuild = lazy(() =>
  import("./features/proposal/ProposalBuild.jsx")
);
const ProposalPrice = lazy(() =>
  import("./features/proposal/ProposalPrice.jsx")
);
const ProposalFinal = lazy(() =>
  import("./features/proposal/ProposalFinal.jsx")
);
const NoPageFound = lazy(() => import("./pages/NoPageFound.jsx"));

// Settings lazy-loaded
const TeamManagement = lazy(() =>
  import("./pages/settings/TeamManagement.jsx")
);
const OrganisationSetting = lazy(() =>
  import("./pages/settings/OrganisationSetting.jsx")
);
const DefaultSetting = lazy(() =>
  import("./pages/settings/DefaultSetting.jsx")
);
const AdminSetting = lazy(() => import("./pages/settings/AdminSetting.jsx"));
const PackageInclusions = lazy(() =>
  import("./pages/settings/PackageInclusions.jsx")
);
const Automation = lazy(() => import("./pages/settings/Automation.jsx"));
const BranchSetting = lazy(() => import("./pages/settings/BranchSetting.jsx"));
const Role = lazy(() => import("./pages/settings/Roles.jsx"));
const APIDocs = lazy(() => import("./pages/settings/APIDocs.jsx"));
const PaymentGateway = lazy(() =>
  import("./pages/settings/PaymentGateway.jsx")
);
const WhatsappBot = lazy(() => import("./pages/settings/WhatsappBot.jsx"));
const SalesTarget = lazy(() =>
  import("./pages/settings/teamManagement/SalesTarget.jsx")
);
const Companies = lazy(() => import("./pages/settings/Companies.jsx"));

// Admin Settings lazy-loaded
const Suppliers = lazy(() =>
  import("./components/SettingsComponents/AdminSettingsComponent/Suppliers.jsx")
);
const Destinations = lazy(() =>
  import(
    "./components/SettingsComponents/AdminSettingsComponent/Destinations.jsx"
  )
);
const RoomType = lazy(() =>
  import("./components/SettingsComponents/AdminSettingsComponent/RoomType.jsx")
);
const MealPlan = lazy(() =>
  import("./components/SettingsComponents/AdminSettingsComponent/MealPlan.jsx")
);
const Hotel = lazy(() =>
  import("./components/SettingsComponents/AdminSettingsComponent/Hotel.jsx")
);
const Activity = lazy(() =>
  import("./components/SettingsComponents/AdminSettingsComponent/Activity.jsx")
);
const Transfer = lazy(() =>
  import("./components/SettingsComponents/AdminSettingsComponent/Transfer.jsx")
);
const Tax = lazy(() =>
  import("./components/SettingsComponents/AdminSettingsComponent/Tax.jsx")
);
const DayItinerary = lazy(() =>
  import(
    "./components/SettingsComponents/AdminSettingsComponent/DayItinerary.jsx"
  )
);
const LeadSource = lazy(() =>
  import(
    "./components/SettingsComponents/AdminSettingsComponent/LeadSource.jsx"
  )
);
const PackageTheme = lazy(() =>
  import(
    "./components/SettingsComponents/AdminSettingsComponent/PackageTheme.jsx"
  )
);
const MailSetting = lazy(() =>
  import(
    "./components/SettingsComponents/AdminSettingsComponent/MailSetting.jsx"
  )
);
const WeatherSetting = lazy(() =>
  import(
    "./components/SettingsComponents/AdminSettingsComponent/WeatherSetting.jsx"
  )
);
const Currency = lazy(() =>
  import("./components/SettingsComponents/AdminSettingsComponent/Currency.jsx")
);

function App() {
  return (
    <>
      <div className="bg-white ">
        <ScrollToTop />
        <Toast />
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/login" element={<Login />} />

            {/* Routes inside MainLayout */}
            <Route element={<AuthWrapper />}>
              <Route element={<MainLayout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/expenses" element={<Expenses />} />
                <Route path="/profile" element={<Profile />} />

                <Route path="/clients" element={<Clients />} />
                <Route path="/clients/:clientId" element={<ClientAccount />} />

                <Route path="/agents" element={<Agents />} />
                <Route path="/agent/:agentId" element={<AgentAccount />} />

                <Route path="/corporate" element={<Corporate />} />
                <Route
                  path="/corporate/:corporateId"
                  element={<CorporateAccount />}
                />

                <Route path="/queries" element={<Queries />} />
                <Route
                  path="/queries/queries-details/:queryId"
                  element={<QueryDetails />}
                />
                <Route
                  path="/queries/queries-details/add-proposal"
                  element={<InsertProposal />}
                />

                <Route path="/itineraries" element={<Itineraries />} />

                <Route element={<ItineraryLayout />}>
                  <Route
                    path="/itinerary-build/:itineraryId"
                    element={<ItineraryBuild />}
                  />
                  <Route
                    path="/itinerary-price/:itineraryId"
                    element={<ItineraryPrice />}
                  />
                  <Route
                    path="/itinerary-final/:itineraryId"
                    element={<ItineraryFinal />}
                  />
                </Route>

                <Route element={<ProposalLayout />}>
                  <Route
                    path="/proposal-build/:proposalId/:queryId"
                    element={<ProposalBuild />}
                  />
                  <Route
                    path="/proposal-price/:proposalId/:queryId"
                    element={<ProposalPrice />}
                  />
                  <Route
                    path="/proposal-final/:proposalId/:queryId"
                    element={<ProposalFinal />}
                  />
                </Route>

                <Route
                  path="/report/profit-loss"
                  element={<ProfitLossReport />}
                />
                <Route
                  path="/report/attendance"
                  element={<AttendanceReport />}
                />
                <Route path="/report/notes" element={<NotesReport />} />
                <Route
                  path="/report/collection"
                  element={<CollectionReport />}
                />
                <Route path="/report/tours" element={<ToursReport />} />
                <Route
                  path="/report/tasks-followups"
                  element={<TasksFollowupsReport />}
                />
                <Route path="/report/mis" element={<MISReport />} />

                {/* Settings */}
                <Route path="/setting" element={<SettingLayout />}>
                  <Route
                    index
                    element={<Navigate to="team-management" replace />}
                  />
                  <Route path="team-management" element={<TeamManagement />} />
                  <Route
                    path="team-management/sales-target/:userId"
                    element={<SalesTarget />}
                  />
                  <Route
                    path="organisation"
                    element={<OrganisationSetting />}
                  />
                  <Route path="default" element={<DefaultSetting />} />
                  <Route path="admin" element={<AdminSetting />} />
                  <Route path="package" element={<PackageInclusions />} />
                  <Route path="automation" element={<Automation />} />
                  <Route path="branch" element={<BranchSetting />} />
                  <Route path="roles" element={<Role />} />
                  <Route path="api-docs" element={<APIDocs />} />
                  <Route path="whatsapp-bot" element={<WhatsappBot />} />
                  <Route path="companies" element={<Companies />} />
                  <Route path="payment-gateway" element={<PaymentGateway />} />
                </Route>

                {/* Admin Subroutes */}
                <Route
                  path="/setting/admin/suppliers"
                  element={<Suppliers />}
                />
                <Route
                  path="/setting/admin/destinations"
                  element={<Destinations />}
                />
                <Route path="/setting/admin/room-type" element={<RoomType />} />
                <Route path="/setting/admin/meal-plan" element={<MealPlan />} />
                <Route path="/setting/admin/hotel" element={<Hotel />} />
                <Route path="/setting/admin/activity" element={<Activity />} />
                <Route path="/setting/admin/transfer" element={<Transfer />} />
                <Route path="/setting/admin/tax" element={<Tax />} />
                <Route
                  path="/setting/admin/day-itinerary"
                  element={<DayItinerary />}
                />
                <Route
                  path="/setting/admin/lead-source"
                  element={<LeadSource />}
                />
                <Route
                  path="/setting/admin/package-theme"
                  element={<PackageTheme />}
                />
                <Route
                  path="/setting/admin/mail-setting"
                  element={<MailSetting />}
                />
                <Route
                  path="/setting/admin/weather-setting"
                  element={<WeatherSetting />}
                />
                <Route path="/setting/admin/currency" element={<Currency />} />
                <Route
                  path="/setting/admin/email-template"
                  element={<EmailTemplates />}
                />
                <Route
                  path="/setting/admin/email-template/edit"
                  element={<EditEmailTemplate />}
                />
              </Route>
            </Route>
            {/* Share Itinerary */}
            <Route
              path="/sharePackage/itinerary-final/:id"
              element={<ViewItinerary type="itinerary" showPrice={true} />}
            />
            <Route
              path="/share/itinerary-final/:id"
              element={<ViewItinerary type="itinerary" showPrice={false} />}
            />
            <Route
              path="/query/:queryId/proposals/:proposalId/withPrice"
              element={<ViewItinerary type="proposal" showPrice={true} />}
            />
            <Route
              path="/query/:queryId/proposals/:proposalId/withoutPrice"
              element={<ViewItinerary type="proposal" showPrice={false} />}
            />
            <Route path="*" element={<NoPageFound />} />
          </Routes>
        </Suspense>
      </div>
    </>
  );
}

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default App;
