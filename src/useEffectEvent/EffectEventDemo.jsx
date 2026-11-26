import React, { useState, useEffect, useEffectEvent } from "react";

function ChatRoom({ roomId, theme }) {
  // 1. Wrap logic that needs fresh state/props, but shouldn't trigger a reconnect
  const onConnected = useEffectEvent(() => {
    console.log(`Connected to ${roomId} using [${theme}] theme!`);
  });

  useEffect(() => {
    console.log(`Connecting to room: ${roomId}...`);
    const timer = setInterval(() => {
      console.log('before onConnected',theme)
      onConnected(); // Always reads the latest `theme`
      console.log('after onConnected',theme)
    }, 1000);

    return () => clearInterval(timer);
    // 2. Only `roomId` is a dependency—changing `theme` will NOT reconnect!
  }, [roomId]);

  return <p>Active Room: {roomId} (Theme: {theme})</p>;
}

export default function EffectEventDemo() {
  const [roomId, setRoomId] = useState("general");
  const [theme, setTheme] = useState("light");

  return (
    <div>
      <ChatRoom roomId={roomId} theme={theme} />
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme (Does NOT reconnect)
      </button>
      <button onClick={() => setRoomId(roomId === "general" ? "random" : "general")}>
        Switch Room (Reconnects)
      </button>
    </div>
  );
}
