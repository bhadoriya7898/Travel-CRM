import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../../redux/features/authSlice";

const SubscriptionCountdown = ({ subscription }) => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    if (user?.userType === "superAdmin") return; // Super admin doesn't have a company subscription
    
    // Use dynamic dashboard backend data if available, fallback to login static data
    const activeSubscription = subscription || user?.companyData?.subscription;
    if (!activeSubscription?.endDate) return;

    const endDate = new Date(activeSubscription.endDate);

    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = endDate.getTime() - now.getTime();

      // If already expired
      if (difference <= 0) {
        dispatch(logout()); // Log out user immediately
        return { expired: true };
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      
      // Only show if 7 days or less remaining
      if (days > 7) {
        return null;
      }

      return {
        days: days,
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    // Update every second
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [user, subscription]);

  if (!timeLeft) return null;

  if (timeLeft.expired) {
    return (
      <div className="bg-accent border border-primary text-text-primary px-4 py-3 rounded-[10px] relative ">
        <strong className="font-bold text-primary">Subscription Expired!</strong>
        <span className="block sm:inline"> Please contact your administrator to renew your subscription.</span>
      </div>
    );
  }

  return (
    <div className="bg-accent border border-primary text-text-primary px-4 py-3 rounded-[10px] relative mb-4 flex items-center justify-between">
      <div>
        <strong className="font-bold text-primary">Subscription Expiring Soon! </strong>
        <span className="block sm:inline">Your company's subscription will expire in:</span>
      </div>
      <div className="font-mono text-xl text-primary font-bold bg-white px-3 py-1 rounded-[10px] shadow-sm">
        {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
      </div>
    </div>
  );
};

export default SubscriptionCountdown;
