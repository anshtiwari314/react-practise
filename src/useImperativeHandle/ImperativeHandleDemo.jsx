import React, { useRef, useImperativeHandle } from "react";

// Child component
function CustomInput({ ref, placeholder }) {
  const realInputRef = useRef(null);

  // Expose ONLY focus() and clear() to the parent
  useImperativeHandle(ref, () => ({
    focus: () => {
      realInputRef.current.focus();
    },
    clear: () => {
      realInputRef.current.value = "";
    },
  }));

  return <input ref={realInputRef} placeholder={placeholder} />;
}

// Parent component
export default function ImperativeDemo() {
  const inputRef = useRef(null);

  return (
    <div>
      <CustomInput ref={inputRef} placeholder="Type something..." />
      <button onClick={() => inputRef?.current?.focus()}>Focus Input</button>
      <button onClick={() => inputRef?.current?.clear()}>Clear Input</button>
    </div>
  );
}
