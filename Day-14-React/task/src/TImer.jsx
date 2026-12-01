import { useEffect, useState } from "react";

const Timer = () => {

  const [seconds, setSeconds] = useState(0);

  useEffect(() => {

    const timer = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
    };

  }, []);

  return (
    <>
      <h1>{seconds}</h1>
    </>
  );
};

export default Timer;