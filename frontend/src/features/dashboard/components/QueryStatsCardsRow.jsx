import { Link } from "react-router-dom";
import { LuSquareArrowOutUpRight } from "react-icons/lu";

const QueryStatsCardsRow = ({ dashboardDetails, formattedDate }) => {
  const stats = dashboardDetails?.queryStats || {};

  return (
    <div className="flex flex-col gap-[40px]">
      <div className="flex flex-col gap-[20px]">
        {/* Top two cards */}
        <div className="flex flex-row w-full justify-between  gap-[20px] flex-wrap">
          <div className="bg-white flex flex-row items-center w-full md:min-w-[300px] sm:[width:calc(50%-25px)] h-[109px] p-[17px] border-border-color border-1 rounded-[20px] gap-[20px] justify-between">
            <span className="flex flex-col">
              <h3 className="font-semibold font-outfit text-[32px] text-text-primary">
                {stats?.todaysQueries || 0}
              </h3>
              <h1 className="font-normal font-outfit text-[24px] text-text-secondary">
                Todays&apos;s Queries
              </h1>
            </span>

            <Link
              to={`/queries?fromDate=${formattedDate}`}
              className="w-[75px] h-[75px] bg-secondery p-[20px] flex items-center justify-center rounded-[20px]"
            >
              <LuSquareArrowOutUpRight className="h-full w-full" />
            </Link>
          </div>

          <div className="bg-white flex flex-row items-center w-full md:min-w-[300px] sm:[width:calc(50%-25px)] h-[109px] p-[17px] border-border-color border-1 rounded-[20px] gap-[20px] justify-between">
            <span className="flex flex-col">
              <h3 className="font-semibold font-outfit text-[32px] text-text-primary">
                {stats?.totalQueries || 0}
              </h3>
              <h1 className="font-normal font-outfit text-[24px] text-text-secondary">
                Total Queries
              </h1>
            </span>
            <Link
              to="/queries"
              className="w-[75px] h-[75px] bg-secondery p-[20px] flex items-center justify-center rounded-[20px]"
            >
              <LuSquareArrowOutUpRight className="h-full w-full" />
            </Link>
          </div>
        </div>

        {/* Four small cards */}
        <div className="flex flex-row flex-wrap gap-[20px] justify-between">
          <div className="bg-white flex flex-col justify-between  flex-wrap  w-full min-w-[233px]  md:[width:calc(25%-22px)]   sm:w-auto   p-[17px] border-border-color border-1 rounded-[20px] gap-[10px] ">
            <h1 className="font-normal font-outfit text-[20px] text-text-secondary">
              Proposal Sent
            </h1>
            <div className="flex flex-row justify-between w-full ">
              <span>
                <h3 className="font-semibold font-outfit text-[32px] text-text-primary">
                  {stats?.proposalSent || 0}
                </h3>
              </span>
              <Link
                to="/queries?status=proposal_sent"
                className="w-[46px] h-[46px] bg-secondery p-[5px] flex items-center justify-center rounded-[10px]"
              >
                <LuSquareArrowOutUpRight className="h-full w-full" />
              </Link>
            </div>
          </div>

          <div className="bg-white flex flex-col justify-between  flex-wrap  w-full min-w-[233px] md:[width:calc(25%-22px)]  sm:w-auto   p-[17px] border-border-color border-1 rounded-[20px] gap-[10px]  ">
            <h1 className="font-normal font-outfit text-[20px] text-text-secondary">
              Total Proposal Confirm
            </h1>
            <div className="flex flex-row justify-between w-full ">
              <span>
                <h3 className="font-semibold font-outfit text-[32px] text-text-primary">
                  {stats?.totalProposalConfirmed || 0}
                </h3>
              </span>
              <Link
                to="/queries?status=confirmed"
                className="w-[46px] h-[46px] bg-secondery p-[5px] flex items-center justify-center rounded-[10px]"
              >
                <LuSquareArrowOutUpRight className="h-full w-full" />
              </Link>
            </div>
          </div>

          <div className="bg-white flex flex-col justify-between  flex-wrap  w-full min-w-[233px] md:[width:calc(25%-22px)]  sm:w-auto   p-[17px] border-border-color border-1 rounded-[20px] gap-[10px]  ">
            <h1 className="font-normal font-outfit text-[20px] text-text-secondary">
              Total Confirmed
            </h1>
            <div className="flex flex-row justify-between w-full ">
              <span>
                <h3 className="font-semibold font-outfit text-[32px] text-text-primary">
                  {stats?.totalQueryConfirmed || 0}
                </h3>
              </span>
              <Link
                to="/queries?status=confirmed"
                className="w-[46px] h-[46px] bg-secondery p-[5px] flex items-center justify-center rounded-[10px]"
              >
                <LuSquareArrowOutUpRight className="h-full w-full" />
              </Link>
            </div>
          </div>

          <div className="bg-white flex flex-col justify-between  flex-wrap  w-full min-w-[233px] md:[width:calc(25%-22px)]  sm:w-auto   p-[17px] border-border-color border-1 rounded-[20px] gap-[10px]  ">
            <h1 className="font-normal font-outfit text-[20px] text-text-secondary">
              Total Lost
            </h1>
            <div className="flex flex-row justify-between w-full ">
              <span>
                <h3 className="font-semibold font-outfit text-[32px] text-text-primary">
                  {stats?.totalQueryLost || 0}
                </h3>
              </span>
              <Link
                to="/queries?status=cancelled"
                className="w-[46px] h-[46px] bg-secondery p-[5px] flex items-center justify-center rounded-[10px]"
              >
                <LuSquareArrowOutUpRight className="h-full w-full" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QueryStatsCardsRow;
