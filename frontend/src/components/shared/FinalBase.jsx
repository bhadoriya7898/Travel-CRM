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
    <div className="flex flex-row items-center justify-between w-full max-w-full sm:max-w-[300px] text-gray-700">
      {/* Start Time */}
      <div className="flex flex-col items-center">
        <span className="text-base sm:text-lg font-bold text-gray-900">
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
        <span className="text-base sm:text-lg font-bold text-gray-900">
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
    <div className="flex flex-col rounded-2xl gap-4 p-4 sm:p-6 border-1 border-border-color text-text-primary w-full min-w-0 bg-white capitalize">
      <h1 className="font-outfit font-medium text-xl sm:text-2xl lg:text-3xl text-text-primary">
        {itinerariesDetails?.itineraryName}{" "}
      </h1>
      <h2 className="text-sm sm:text-base">
        {itinerariesDetails?.destination?.toString()} - Adult:
        {itinerariesDetails?.adult} | Child:{itinerariesDetails?.child}
      </h2>

      <div className="flex flex-col gap-6 w-full min-w-0">
        <div className="w-full flex flex-col gap-4 rounded-2xl min-w-0">
          <div className="h-40 sm:h-56 lg:h-64 w-full min-w-0">
            <img
              className="w-full h-full object-cover rounded-2xl"
              src={itinerariesDetails?.coverImage || buildBanner}
              alt="banner"
            />
          </div>
        </div>

        {/* PRICE SUMMARY SECTION - Hidden if hidePrice is true */}
        {!hidePrice && (
          <div className="flex flex-col lg:flex-row lg:justify-between w-full max-w-full items-center gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200 min-w-0">
            <div className="flex flex-col gap-2 w-full lg:w-auto min-w-0">
              <h1 className="font-outfit text-xl sm:text-2xl lg:text-3xl font-semibold text-green-700">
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
            <div className="w-full lg:w-auto lg:text-right min-w-0">
              <h1 className="text-base sm:text-lg font-semibold text-gray-500 uppercase mb-1">
                Total Price
              </h1>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 line-through">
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
      <div className="flex flex-col gap-6 max-h-[500px] sm:max-h-[700px] lg:max-h-[1000px] overflow-y-auto py-5 pr-2 min-w-0">
        {dayWiseBuildItems &&
          Object.entries(dayWiseBuildItems).map(
            ([dayLabel, { data, dayInfo }], index) => (
              <div
                key={dayLabel}
                className="flex flex-col gap-4 rounded-2xl border border-border-color bg-white/60 p-4 shadow-sm min-w-0"
              >
                {/* Day header */}
                <div className="flex flex-wrap items-center gap-2 border-b border-border-color/60 pb-3 min-w-0">
                  <span className="inline-flex items-center rounded-xl bg-secondery px-3 py-1 text-xs sm:text-sm font-semibold text-primary">
                    Day {index + 1}
                  </span>
                  <span className="text-sm font-medium text-text-secondary">
                    {dayLabel}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-text-secondary">
                    {dayInfo?.year || ""}
                  </span>
                </div>

                {/* Day info: title + description */}
                <div className="flex flex-col gap-2 text-xs sm:text-sm text-text-primary min-w-0">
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
                <div className="flex flex-col gap-4 min-w-0">
                  {data.map((item, i) => (
                    <div
                      key={`${dayLabel}-${i}`}
                      className="relative mx-2 flex flex-col sm:flex-row gap-4 p-4 rounded-2xl border border-border-color bg-secondery shadow-sm w-full min-w-0"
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
                      <div className="w-full sm:w-auto flex-shrink-0 min-w-0">
                        <img
                          src={item?.image || "/fallback.jpg"}
                          alt={item?.name || "Service"}
                          className="w-full sm:w-[110px] h-40 sm:h-[110px] object-cover rounded-xl border border-border-color bg-gray-100"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <div className="flex flex-col gap-1 min-w-0">
                          <h1 className="line-clamp-1 font-outfit text-sm sm:text-base font-semibold text-text-primary truncate">
                            {item?.name}
                          </h1>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-text-secondary min-w-0">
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
    <div className="flex flex-col rounded-2xl gap-6 p-4 sm:p-6 border-1 border-border-color text-text-primary w-full min-w-0 bg-white ">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
        {itinerariesDetails?.packageTerms?.map((terms, index) => (
          <div
            key={index}
            className="w-full bg-secondary border-1 border-border-color rounded-2xl p-4 max-h-[250px] sm:max-h-[300px] overflow-auto min-w-0"
          >
            <h1 className="text-lg sm:text-xl font-outfit font-medium capitalize text-wrap truncate">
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
    <div className="flex flex-col rounded-2xl gap-5 p-4 sm:p-6 border border-border-color bg-white shadow-sm min-w-0 w-full">
      {/* User Profile Section */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 border-b border-border-color pb-4 min-w-0">
        <div className="shrink-0">
          <span className="h-12 w-12 bg-primary rounded-full flex items-center justify-center text-secondery text-[20px] font-bold shadow-md">
            {user.firstName[0]}
          </span>
        </div>
        <div className="flex flex-col min-w-0">
          <h1 className="font-outfit font-bold text-lg sm:text-xl text-text-primary leading-tight truncate">
            Travool Admin
          </h1>
          <h2 className="font-outfit font-medium text-text-secondary text-sm sm:text-base truncate">
            Tripocio
          </h2>
        </div>
      </div>

      {/* Contact Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
        <div className="flex flex-col gap-[5px] min-w-0">
          <h1 className="font-outfit text-xs sm:text-sm font-semibold text-text-secondary uppercase tracking-wider truncate">
            Email Address
          </h1>
          <h3 className="font-outfit text-sm sm:text-base font-medium text-text-primary break-all">
            {user?.email}
          </h3>
        </div>

        <div className="flex flex-col gap-[5px] min-w-0">
          <h1 className="font-outfit text-xs sm:text-sm font-semibold text-text-secondary uppercase tracking-wider truncate">
            Phone Number
          </h1>
          <h3 className="font-outfit text-sm sm:text-base font-medium text-text-primary truncate">
            {user?.mobile || "N/A"}
          </h3>
        </div>
      </div>

      {/* FOOTER TOTAL PRICE SECTION - Hidden if hidePrice is true */}
      {!hidePrice && (
        <div className="mt-3 bg-primary/5 p-4 rounded-xl flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 border border-primary/10 min-w-0">
          <span className="flex flex-col min-w-0">
            <h1 className="font-outfit text-base sm:text-lg font-bold text-text-primary truncate">
              Total Price
            </h1>
            <p className="text-[12px] text-text-secondary truncate">
              Incl. of all taxes
            </p>
          </span>
          <h3 className="font-outfit text-lg sm:text-xl lg:text-2xl font-bold text-primary truncate">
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
