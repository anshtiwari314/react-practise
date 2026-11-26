import React from "react";
import { useFormStatus } from "react-dom";

// 1. Child component rendered INSIDE the <form>
function SubmitButton() {
  // Automatically tracks the nearest parent <form>'s submission state
  const { pending, data } = useFormStatus();

  return (
    <div>
      <button type="submit" disabled={pending}>
        {pending ? "Adding Todo..." : "Add Todo"}
      </button>

      {/* Optional: You can even read the submitted FormData while pending */}
      {pending && <p>Saving "{data?.get("todo")}"...</p>}
    </div>
  );
}

// 2. Parent component containing the <form>
export default function FormStatusDemo() {

  async function addTodoAction(formData) {
    const todo = formData.get("todo");
    // Simulate a 3-second server request
    await new Promise((resolve) => setTimeout(resolve, 10000));
    console.log("Saved:", todo);
  }

  return (
    <form action={addTodoAction}>
      <input type="text" name="todo" placeholder="Enter a task" required />
      
      {/* SubmitButton must be a child of <form> for useFormStatus to work */}
      <SubmitButton />
    </form>
  );
}
