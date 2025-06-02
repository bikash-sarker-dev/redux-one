"use client";
import {
  decrement,
  increment,
  useAppDispatch,
  useAppSelector,
} from "../store/store";

const CounterPage = () => {
  let count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();
  return (
    <div className="flex justify-center items-center h-screen flex-col">
      <h1 className="text-3xl font-bold mb-5">this is counter</h1>
      <div className="space-x-7">
        <button
          onClick={() => dispatch(increment())}
          className="bg-green-400 px-4 py-2 text-4xl"
        >
          +
        </button>
        <span className="text-6xl">{count}</span>
        <button
          onClick={() => dispatch(decrement())}
          className="bg-red-400 px-4 py-2 text-4xl"
        >
          -
        </button>
      </div>
    </div>
  );
};

export default CounterPage;
