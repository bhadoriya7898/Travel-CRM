import { useState, useEffect } from "react";
import Clock from "react-clock";
import moment from "moment-timezone";
import { CITY_TO_TIMEZONES } from "../../utils/OtherUtils";

const CityClock = ({ city }) => {
  const [timeString, setTimeString] = useState("");
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const timezone = CITY_TO_TIMEZONES[city.toLowerCase()] || moment.tz.guess();
    const tick = () => {
      const now = moment().tz(timezone);
      setTimeString(now.format("hh:mm:ss A"));
      setDate(now.format("hh:mm:ss A"));
    };
    tick();
    const timerId = setInterval(tick, 1000);
    return () => clearInterval(timerId);
  }, [city]);

  return (
    <div className="flex flex-col items-center gap-2">
      <Clock value={date} />
      <div>{timeString}</div>
    </div>
  );
};

export default CityClock;
