import React, { useState, useEffect, useDebugValue } from "react";

// Custom hook
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Shows "OnlineStatus: Online 🟢" or "OnlineStatus: Offline 🔴" in React DevTools
  useDebugValue(isOnline ? "Online 🟢" : "Offline 🔴");

  return isOnline;
}

export default function DebugValueDemo() {
  const isOnline = useOnlineStatus();
  return <p>Network Status: {isOnline ? "Connected" : "Disconnected"}</p>;
}
