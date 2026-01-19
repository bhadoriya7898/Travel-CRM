import DOMPurify from "dompurify";
import buildBanner from "../../assets/images/buildBanner.png";
import {
  accommodation,
  activity,
  flight,
  insurance,
  meal,
  transport,
} from "../../utils/ititneraryIcons.js";
import {
  formateTime,
  getTimeDifference,
  getTotal,
} from "../../utils/OtherUtils.js";
import { FaPlane } from "react-icons/fa";

const icons = {
  accommodation,
  activity,
  flight,
  insurance,
  meal,
  transport,
};

const FlightRoute = ({ start, end }) => (
  <div className="flex flex-col items-center justify-center w-full px-4">
    <div className="flex flex-row items-center justify-between w-full max-w-[300px] text-gray-700">
      {/* Start Time */}
      <div className="flex flex-col items-center">
        <span className="text-lg font-bold text-gray-900">
          {formateTime(start) || "--:--"}
        </span>
        <span className="text-xs text-gray-500 font-medium uppercase">Dep</span>
      </div>

      {/* Visual Route */}
      <div className="flex flex-col items-center flex-1 px-4">
        <span className="text-[10px] text-gray-500 font-medium mb-1">
          {getTimeDifference(start, end)}
        </span>
        <div className="relative w-full flex items-center justify-center">
          <div className="h-[2px] w-full bg-gray-300 absolute"></div>
          <FaPlane className="text-primary z-10" size={16} />
        </div>
        <span className="text-[10px] text-gray-400 mt-1 font-medium tracking-wide">
          DIRECT
        </span>
      </div>

      {/* End Time */}
      <div className="flex flex-col items-center">
        <span className="text-lg font-bold text-gray-900">
          {formateTime(end) || "--:--"}
        </span>
        <span className="text-xs text-gray-500 font-medium uppercase">Arr</span>
      </div>
    </div>
  </div>
);

const FinalBase = ({
  data: itinerariesDetails,
  user,
  dayWiseBuildItems,
  hidePrice = false,
}) => (
  <>
    {/* Banner Div */}
    <div className="flex flex-col rounded-[20px] gap-[18px] p-[10px] border-1 border-border-color text-text-primary w-full bg-white capitalize">
      <h1 className="font-outfit font-medium text-[32px] text-text-primary">
        {itinerariesDetails?.itineraryName}{" "}
      </h1>
      <h2>
        {itinerariesDetails?.destination?.toString()} - Adult:
        {itinerariesDetails?.adult} | Child:{itinerariesDetails?.child}
      </h2>

      <div className="flex flex-col gap-[40px] w-full">
        <div className="w-full flex flex-col gap-[15px] rounded-[20px]">
          <div className="h-[270px] w-full">
            <img
              className="w-full h-full object-cover rounded-[20px]"
              src={itinerariesDetails?.coverImage || buildBanner}
              alt="banner"
            />
          </div>
        </div>

        {/* PRICE SUMMARY SECTION - Hidden if hidePrice is true */}
        {!hidePrice && (
          <div className="flex flex-wrap justify-between w-full max-w-full items-center gap-6 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="flex flex-col gap-2 min-w-[280px]">
              <h1 className="font-outfit text-2xl font-semibold text-green-700">
                ₹{" "}
                {itinerariesDetails?.priceDetails?.finalPrice?.toLocaleString()}
              </h1>
              <p className="text-sm text-gray-600">
                {itinerariesDetails?.adult} Adult
                {itinerariesDetails?.adult > 1 ? "s" : ""} &nbsp;|&nbsp;{" "}
                {itinerariesDetails?.child} Child
                {itinerariesDetails?.child > 1 ? "ren" : ""}
              </p>
              <p className="text-sm text-gray-700">
                Adult Rate:{" "}
                <span className="font-medium">
                  ₹{" "}
                  {itinerariesDetails?.priceDetails?.adultRate?.toLocaleString()}
                </span>{" "}
                &nbsp;|&nbsp; Child Rate:{" "}
                <span className="font-medium">
                  ₹{" "}
                  {itinerariesDetails?.priceDetails?.childRate?.toLocaleString()}
                </span>
              </p>
              <p className="text-sm text-gray-700">
                Total PAX:{" "}
                <span className="font-medium">
                  {(itinerariesDetails?.adult ?? 0) +
                    (itinerariesDetails?.child ?? 0)}
                </span>
              </p>
              <p className="text-sm text-red-600 font-semibold">
                Discount: ₹{" "}
                {itinerariesDetails?.priceDetails?.totalDiscount?.toLocaleString()}
              </p>
              <p className="text-sm text-blue-700 font-semibold">
                Tax: ₹{" "}
                {itinerariesDetails?.priceDetails?.totalTax?.toLocaleString()}
              </p>
            </div>
            <div className="min-w-[140px] text-right">
              <h1 className="text-lg font-semibold text-gray-500 uppercase mb-1">
                Total Price
              </h1>
              <h3 className="text-xl font-bold text-gray-900 line-through">
                ₹{" "}
                {getTotal(
                  itinerariesDetails?.priceDetails?.totalPriceWithoutDiscount,
                  itinerariesDetails?.priceDetails?.extraMarkup,
                  itinerariesDetails?.priceDetails?.totalMarkup
                ).toLocaleString()}
              </h3>
            </div>
          </div>
        )}
      </div>
      {console.log(dayWiseBuildItems)}
      <div className="flex flex-col gap-6 max-h-[1060px] overflow-y-auto py-5 pr-2">
        {dayWiseBuildItems &&
          Object.entries(dayWiseBuildItems).map(
            ([dayLabel, { data, dayInfo }], index) => (
              <div
                key={dayLabel}
                className="flex flex-col gap-4 rounded-2xl border border-border-color bg-white/60 p-4 shadow-sm"
              >
                {/* Day header */}
                <div className="flex items-center gap-3 border-b border-border-color/60 pb-3">
                  <span className="inline-flex items-center rounded-xl bg-secondery px-3 py-1 text-sm font-semibold text-primary">
                    Day {index + 1}
                  </span>
                  <span className="text-sm font-medium text-text-secondary">
                    {dayLabel}
                  </span>
                  <span className="text-sm font-medium text-text-secondary">
                    {dayInfo?.year || ""}
                  </span>
                </div>

                {/* Day info: title + description */}
                <div className="flex flex-col gap-2 text-sm text-text-primary">
                  {dayInfo?.title && (
                    <div className="flex flex-wrap items-baseline gap-2">
                      <p className="font-medium">{dayInfo.title}</p>
                    </div>
                  )}

                  {dayInfo?.description && (
                    <div className="flex flex-col gap-1">
                      <div
                        className="prose prose-sm max-w-none text-text-secondary [&>p]:mb-1 [&>ul]:list-disc [&>ul]:pl-4"
                        dangerouslySetInnerHTML={{
                          __html: DOMPurify.sanitize(dayInfo.description),
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Services cards */}
                <div className="flex flex-col gap-4">
                  {data.map((item, i) => (
                    <div
                      key={`${dayLabel}-${i}`}
                      className="relative mx-2 flex min-h-[160px] flex-row items-stretch gap-4 rounded-2xl border border-border-color bg-secondery p-4 shadow-sm"
                    >
                      {/* Service icon badge */}
                      <span className="absolute -top-3 -left-3 rounded-full border border-white bg-primary/10 p-2 shadow-sm">
                        {(() => {
                          const Icon = icons[item?.service];
                          return Icon ? (
                            <Icon size={18} className="text-primary" />
                          ) : null;
                        })()}
                      </span>

                      {/* Image */}
                      <div className="flex-shrink-0">
                        <img
                          src={item?.image || "/fallback.jpg"}
                          alt={item?.name || "Service"}
                          className="h-[110px] w-[110px] rounded-2xl border border-border-color object-cover bg-gray-100"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <div className="flex flex-col gap-1">
                          <h1 className="line-clamp-1 font-outfit text-base font-semibold text-text-primary">
                            {item?.name}
                          </h1>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-text-secondary">
                            {item?.date && (
                              <span className="text-primary">{item.date}</span>
                            )}
                            {item?.date && item?.service && (
                              <span className="text-border-color">|</span>
                            )}
                            {item?.service && (
                              <span className="rounded-full border border-border-color bg-white px-2 py-0.5 uppercase tracking-wide">
                                {item.service}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Details / route */}
                        {item?.service === "flight" ? (
                          <div className="mt-1 w-full max-w-md rounded-xl border border-dashed border-border-color bg-white p-3">
                            <FlightRoute start={item?.start} end={item?.end} />
                          </div>
                        ) : (
                          <div
                            className="mt-1 text-sm text-text-secondary line-clamp-4 font-outfit [&>p]:mb-1 [&>ul]:list-disc [&>ul]:pl-4"
                            dangerouslySetInnerHTML={{
                              __html: DOMPurify.sanitize(
                                item?.description ||
                                  "No additional details available."
                              ),
                            }}
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          )}
      </div>
    </div>

    {/* Third Div Important Tips Terms And Condition And etc Div */}
    <div className="flex flex-col rounded-[20px] gap-[40px] p-[15px] border-1 border-border-color text-text-primary w-full bg-white ">
      <div className="flex flex-wrap gap-[20px] justify-between">
        {itinerariesDetails?.packageTerms?.map((terms, index) => (
          <div
            key={index}
            className="max-w-full md:min-w-[45%] md:max-w-[40%] bg-secondary border-1 border-border-color rounded-[20px] p-[20px] flex-wrap max-h-[300px] overflow-auto"
          >
            <h1 className="text-[24px] font-outfit font-medium capitalize text-wrap">
              {terms?.title}
            </h1>
            <div
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(terms?.description || ""),
              }}
            />
          </div>
        ))}
      </div>
    </div>

    {/* Fifth Div Admin Div */}
    <div className="flex flex-col rounded-[20px] gap-[30px] p-[25px] border border-border-color bg-white shadow-sm">
      {/* User Profile Section */}
      <div className="flex flex-row gap-[15px] items-center border-b border-border-color pb-[20px]">
        <div className="shrink-0">
          <span className="h-[50px] w-[50px] bg-primary rounded-full flex items-center justify-center text-secondery text-[20px] font-bold shadow-md">
            {user.firstName[0]}
          </span>
        </div>
        <div className="flex flex-col">
          <h1 className="font-outfit font-bold text-[24px] text-text-primary leading-tight">
            Travool Admin
          </h1>
          <h2 className="font-outfit font-medium text-text-secondary text-[16px]">
            Tripocio
          </h2>
        </div>
      </div>

      {/* Contact Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
        <div className="flex flex-col gap-[5px]">
          <h1 className="font-outfit text-[14px] font-semibold text-text-secondary uppercase tracking-wider">
            Email Address
          </h1>
          <h3 className="font-outfit text-[18px] font-medium text-text-primary break-all">
            {user?.email}
          </h3>
        </div>

        <div className="flex flex-col gap-[5px]">
          <h1 className="font-outfit text-[14px] font-semibold text-text-secondary uppercase tracking-wider">
            Phone Number
          </h1>
          <h3 className="font-outfit text-[18px] font-medium text-text-primary">
            {user?.mobile || "N/A"}
          </h3>
        </div>
      </div>

      {/* FOOTER TOTAL PRICE SECTION - Hidden if hidePrice is true */}
      {!hidePrice && (
        <div className="mt-[10px] bg-primary/5 p-[15px] rounded-[15px] flex flex-row justify-between items-center border border-primary/10">
          <span className="flex flex-col">
            <h1 className="font-outfit text-[16px] font-bold text-text-primary">
              Total Price
            </h1>
            <p className="text-[12px] text-text-secondary">
              Incl. of all taxes
            </p>
          </span>
          <h3 className="font-outfit text-[24px] font-bold text-primary">
            ₹{" "}
            {itinerariesDetails?.priceDetails?.finalPrice?.toLocaleString(
              "en-IN"
            )}
          </h3>
        </div>
      )}
    </div>
  </>
);

export default FinalBase;
