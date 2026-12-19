import { useRef, useEffect, useCallback } from 'react';

export function useThrottledCallback(fn, interval = 500) {
  const fnRef = useRef(fn);
  const lastExecuted = useRef(0);

  useEffect(() => {
    fnRef.current = fn;
  }, [fn]);

  return useCallback((...args) => {
    const now = Date.now();

    if (now - lastExecuted.current >= interval) {
      lastExecuted.current = now;
      fnRef.current(...args);
    }
  }, [interval]);
}

function SubmitButton() {
    const handlePayment = useThrottledCallback(() => {
      console.log('Payment processed!');
    }, 2000);
  
    return <button onClick={handlePayment}>Pay Now</button>;
  }
  