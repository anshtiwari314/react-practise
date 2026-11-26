import React, { useId } from "react";

function FormField({ label, type = "text" }) {
  // Generates a unique ID per component instance (e.g., "_r_0_", "_r_1_")
  const id = useId();

  return (
    <div>
      <label htmlFor={id}>{label}: </label>
      <input id={id} type={type} />
    </div>
  );
}

export default function IdDemo() {
  return (
    <form>
      {/* Both fields get guaranteed unique IDs without collisions */}
      <FormField label="First Name" />
      <FormField label="Email" type="email" />
    </form>
  );
}
