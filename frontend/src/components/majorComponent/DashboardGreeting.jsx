import { useEffect, useState } from "react";
import Clock from "react-clock";
import { useSelector } from "react-redux";
import "react-clock/dist/Clock.css";
import "../.././clock.css";

export default function DashboardClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const s = time.getSeconds();
  const m = time.getMinutes();
  const h = time.getHours() % 12;

  // Calculate rotation angles
  //   const secondDeg = (s / 60) * 360;
  const minuteDeg = (m / 60) * 360 + (s / 60) * 6;
  const hourDeg = (h / 12) * 360 + (m / 60) * 30;

  const { user } = useSelector((state) => state.auth);

  const [value, setValue] = useState(new Date());
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setValue(new Date()), 60000);

    // Greeting logic
    const hours = value.getHours();
    if (hours >= 5 && hours < 12) setGreeting("Good Morning");
    else if (hours >= 12 && hours < 17) setGreeting("Good Afternoon");
    else if (hours >= 17 && hours < 21) setGreeting("Good Evening");
    else setGreeting("Good Night");

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="h-auto md:min-h-[358px] p-[20px] flex flex-col flex-wrap md:flex-row items-center gap-[20px] justify-between border-1 border-border-color rounded-[20px]  bg-white">
      {/* Left Side - Greeting */}
      <div className="flex flex-col min-h-[263px]  justify-start md:justify-between font-outfit">
        <div className="flex flex-col gap-[10px]">
          <h1 className="font-semibold text-[32px] text-primary">
            {greeting},
          </h1>
          <h3 className="font-semibold text-[24px] text-text-primary">{`${user?.firstName} ${user?.lastName}`}</h3>
        </div>
        <div>
          <h1 className="font-semibold text-[32px] text-text-primary inline-flex">
            {value.getDate().toString().padStart(2, "0")}
          </h1>
          <h3 className="font-semibold text-[24px] text-text-secondary">
            {(() => {
              const d = value;
              const weekday = d.toLocaleDateString("en-US", {
                weekday: "short",
              });
              const month = d.toLocaleDateString("en-US", { month: "long" });
              const year = d.getFullYear();
              return `${weekday}, ${month} ${year}`;
            })()}
          </h3>
        </div>
      </div>

      {/* Right Side - Analog Clock */}
      <div className="flex flex-col sm:flex-row items-center gap-[40px] w-auto ">
        <div className="text-text-primary font-semibold ">
          <p className="text-[16px]">Time</p>
          <h2 className="text-[52px] inline-flex">
            {value.toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </h2>
        </div>
        {/* <div className="z-10">
          <Clock
            value={value}
            renderNumbers={true}
            renderMinuteMarks={false}
            renderSecondHand={false}
            size={250}
            className={""}
          />
        </div> */}
        <div className="clock-face hidden sm:block">
          {/* Marks */}
          <div className="tick t1" />
          <div className="tick t2" />
          {/* <div className="tick t3" /> */}
          <div className="tick t4" />
          <div className="tick t5" />
          {/* <div className="tick t6" /> */}
          <div className="tick t7" />
          <div className="tick t8" />
          {/* <div className="tick t9" /> */}
          <div className="tick t10" />
          <div className="tick t11" />
          {/* Hands */}
          <div
            className="hand hour"
            style={{ transform: `translate(-50%, -100%) rotate(${hourDeg}deg)` }}
          />
          <div
            className="hand minute"
            style={{ transform: `translate(-50%, -100%) rotate(${minuteDeg}deg)` }}
          />
          {/* <div
  className="hand second"
  style={{ transform: `translate(-50%, -100%) rotate(${secondDeg}deg)` }}
/> */}

          {/* Numbers */}
          <div className="number num12">12</div>
          <div className="number num3">3</div>
          <div className="number num6">6</div>
          <div className="number num9">9</div>
          {/* Center Dot */}
          <div className="center-dot" />
        </div>


      </div>
    </div>
  );
}
