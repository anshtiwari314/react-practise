import { useActionState } from 'react';

// 1. Define the Action (an async function)
// It automatically receives the previous state and the submitted FormData
async function subscribeAction(previousState, formData) {
  const email = formData.get('email');

  // Simulate an API call
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (!email.includes('@')) {
    return { error: 'Please enter a valid email address.', success: false };
  }

  return { error: null, success: true, message: `Subscribed ${email}!` };
}

export default function NewsletterForm() {
  // 2. Wire the Action to component state
  const [state, formAction, isPending] = useActionState(subscribeAction, {
    error: null,
    success: false,
    message: '',
  });

  return (
    // 3. Pass the formAction directly to the <form> action prop
    <form action={formAction}>
      <input 
        type="text" 
        name="email" 
        placeholder="Enter your email" 
        disabled={isPending} 
      />
      
      <button type="submit" disabled={isPending}>
        {isPending ? 'Subscribing...' : 'Subscribe'}
      </button>

      {/* Display feedback returned from the Action */}
      {state.error && <p style={{ color: 'red' }}>{state.error}</p>}
      {state.success && <p style={{ color: 'green' }}>{state.message}</p>}
    </form>
  );
}
