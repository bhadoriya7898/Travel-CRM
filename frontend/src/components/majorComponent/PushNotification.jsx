import { useEffect } from "react";
import axiosInstance from "../../utils/axiosInstance";

const PUBLIC_VAPID_KEY =
  "BN-b2xv8WrZ_eXCWOWWKAYec-HScRn_O_zpY1FDJbSIBHEE2zGLY6fYkHBj5w4gkAnCrX6t21D_SRTd0iS5xtRw";

function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map((char) => char.charCodeAt(0)));
}

function PushNotification() {
  useEffect(() => {
    if ("serviceWorker" in navigator && "PushManager" in window) {
      registerServiceWorker().catch(console.error);
    }
  }, []);

  async function registerServiceWorker() {
    const registration = await navigator.serviceWorker.register(
      "/service-worker.js"
    );
    console.log("Service Worker registered");

    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      alert("Push Notification permission denied");
      return;
    }

    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(PUBLIC_VAPID_KEY),
    });

    const { data } = await axiosInstance.post("/notification/subscribe", {
      subscriptionObject: subscription,
    });

    if (!data.success) {
      alert("Failed to subcribe for push notifications. Please try again");
      return;
    }
    console.log(data);

    // await fetch("http://localhost:3000/subscribe", {
    //   method: "POST",
    //   body: JSON.stringify(subscription),
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    // });

    console.log("Push subscription sent to server");
  }

  return null;
}

export default PushNotification;
