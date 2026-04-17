import React, { useState, useEffect, useRef } from "react";

export default function App() {
  const WORK_TIME = 25 * 60;
  const BREAK_TIME = 5 * 60;

  const [isRunning, setIsRunning] = useState(false);
  const [remainingTime, setRemainingTime] = useState(WORK_TIME);
  const [mode, setMode] = useState("WORK"); //WORK : BREAK

  const IntervalRef = useRef(null);

  const toggleTimer = () => {
    if (isRunning) {
      //pause it

      setIsRunning(false);
      clearInterval(IntervalRef.current);
      IntervalRef.current = null;
    } else {
      //resume it

      setIsRunning(true);
      IntervalRef.current = setInterval(() => {
        setRemainingTime((prev) => {
          if (prev == 0) return prev;
          return prev - 1;
        });
      }, 1000);
    }
  };

  useEffect(() => {
    if (remainingTime > 0) return;

    if (mode === "WORK") {
      setMode("BREAK");
      setRemainingTime(BREAK_TIME);
    } else {
      setMode("WORK");
      setRemainingTime(WORK_TIME);
    }
  }, [remainingTime]);

  const resetTimer = () => {
    setIsRunning(false);
    setRemainingTime(WORK_TIME);
    setMode("WORK");
    clearInterval(IntervalRef.current);
    IntervalRef.current = null;
  };

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  return (
    <>
      <div className=" mt-10 text-center">
        <h1
          style={{
            fontSize: "45px", fontWeight: "50"
          }}
        >
          {mode} MODE
        </h1>
        <h1
          style={{
            fontSize: "200px",
          }}
        >
          {formatTime(remainingTime)}
        </h1>
        <button className="w-200 h-20 bg-green-500 " onClick={toggleTimer}>
          {isRunning ? "Pause" : "Start"}
        </button>
        <br />
        <br />
        <button className="w-200 h-20 bg-red-500 " onClick={resetTimer}>
          Reset
        </button>
      </div>
    </>
  );
}
