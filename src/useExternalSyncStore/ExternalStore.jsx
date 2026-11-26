import React, { useSyncExternalStore } from "react";

// --- 1. External Store (Lives completely outside React) ---
let count = 0;
const listeners = new Set();

const counterStore = {
  increment() {
    count += 1;
    // Notify all subscribed React components
    listeners.forEach((listener) => listener());
  },
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener); // Cleanup
  },
  getSnapshot() {
    return count;
  },
};

// --- 2. React Components Subscribing to the Store ---
function CounterDisplay() {
  const currentCount = useSyncExternalStore(
    counterStore.subscribe,
    counterStore.getSnapshot
  );
  return <h3>Global Count: {currentCount}</h3>;
}

export default function SyncExternalStoreDemo() {
  return (
    <div>
      <CounterDisplay />
      <button onClick={() => counterStore.increment()}>
        Increment External Store
      </button>
    </div>
  );
}
