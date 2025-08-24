import { useRef } from 'react';

function useDebounce(fn, delay) {
  const timeout = useRef(null);

  return (...args) => {
    if (timeout.current) {
      clearTimeout(timeout.current);
    }

    timeout.current = setTimeout(async () => {
      fn(...args);
      timeout.current = null; // Clear the timeout reference after execution
    }, delay);
  };
}

function useAsyncDebounce(fn, delay) {
  const timeout = useRef(null);
  const isRunning = useRef(false);
  const callNextFn = useRef(false);
  const newArgs = useRef([]);

  const call = (...args) => {
    if (isRunning.current) {
      newArgs.current = args;
      callNextFn.current = true
      return
    } else {
      clearTimeout(timeout.current);
      newArgs.current = []
      callNextFn.current = false
    }
    new Promise((resolve) => {
      timeout.current = setTimeout(async () => {
        isRunning.current = true;
        await fn(...args)
        resolve()
        isRunning.current = false;
        if (callNextFn.current) call(...newArgs.current)
      }, delay)
    })
  };
  return call
}

export {
  useDebounce,
  useAsyncDebounce,
};