import { increment, decrement, incrementByAmount } from './features/counter/counterSlice';
import { useSelector, useDispatch } from 'react-redux';

export default function Counter() {
    // Read the value from the store
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();
  
    return (
      <div>
        <h2>Count: {count}</h2>
        <button onClick={() => dispatch(increment())}>+1</button>
        <button onClick={() => dispatch(decrement())}>-1</button>
        <button onClick={() => dispatch(incrementByAmount(5))}>+5</button>
      </div>
    );
  }