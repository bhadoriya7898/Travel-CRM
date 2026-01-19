// eslint-disable-next-line no-unused-vars
const WeatherClocksRow = ({ weatherSettings, CityClock }) => {
  if (!weatherSettings) return null;

  const citiesKey = ["city1", "city2", "city3", "city4"];

  return (
    <section className="flex flex-col md:flex-row gap-[20px] justify-between w-full">
      <div className="flex flex-row flex-wrap gap-[20px] justify-between w-full items-center">
        {Object.entries(weatherSettings).map(([key, value]) => {
          if (!citiesKey.includes(key)) return null;
          return (
            <div
              key={key}
              className="bg-white flex items-center space-x-4 px-4 py-3 border border-border-color rounded-[20px] flex-grow md:flex-grow-0 w-full md:w-[calc(25%-15px)]"
            >
              <div className="flex flex-col gap-1 flex-grow">
                <h1 className="font-outfit font-semibold text-[20px] sm:text-[24px] text-text-primary truncate max-w-full uppercase">
                  {value}
                </h1>
                <CityClock city={value} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WeatherClocksRow;
