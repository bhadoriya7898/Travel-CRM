import { useEffect, useRef, useState } from "react";
import ReactCountryFlag from "react-country-flag";
import { MdKeyboardArrowDown } from "react-icons/md";
import { countryData } from "../../utils/OtherUtils";

const CountryCodeSelector = ({
  setValue,
  watch,
  name = "countryCode",
  className = "",
  defaultValue = "+91",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef(null);

  const selectedDialCode = watch ? watch(name) : defaultValue;

  const selectedCountry =
    countryData.find((c) => c.dial_code === selectedDialCode) ||
    countryData.find((c) => c.code === "IN");

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredCountries = countryData.filter(
    (country) =>
      country.name.toLowerCase().includes(search.toLowerCase()) ||
      country.dial_code.includes(search) ||
      country.code.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (country) => {
    if (setValue) {
      setValue(name, country.dial_code);
    }
    setIsOpen(false);
    setSearch("");
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 h-[45px] px-3 bg-white border border-border-color rounded-[10px] cursor-pointer hover:border-primary transition-colors min-w-[100px]"
      >
        <ReactCountryFlag
          countryCode={selectedCountry?.code}
          svg
          style={{ width: "1.5em", height: "1.5em" }}
        />
        <span className="text-text-primary font-outfit text-[16px]">
          {selectedCountry?.dial_code}
        </span>
        <MdKeyboardArrowDown className="text-text-secondary ml-auto" />
      </div>

      {isOpen && (
        <div className="absolute top-[50px] left-0 z-50 w-[280px] bg-white border border-border-color rounded-[10px] shadow-lg overflow-hidden flex flex-col max-h-[300px]">
          <div className="p-2 border-b border-border-color sticky top-0 bg-white z-10">
            <input
              type="text"
              placeholder="Search country..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-primary font-outfit"
            />
          </div>

          <div className="overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country) => (
                <div
                  key={country.code}
                  onClick={() => handleSelect(country)}
                  className={`flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedDialCode === country.dial_code ? "bg-blue-50" : ""
                  }`}
                >
                  <ReactCountryFlag
                    countryCode={country.code}
                    svg
                    style={{ width: "1.2em", height: "1.2em" }}
                  />
                  <span className="text-text-primary font-outfit text-sm flex-1">
                    {country.name}
                  </span>
                  <span className="text-text-secondary font-outfit text-sm font-medium">
                    {country.dial_code}
                  </span>
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-text-secondary text-sm font-outfit">
                No country found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CountryCodeSelector;
