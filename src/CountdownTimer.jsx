import React, { useState, useEffect } from "react";

export default function CountdownPage() {

  const targetDate = "2026-12-13T00:00:00";

  const calculateTimeLeft = () => {

    const difference =
      new Date(targetDate).getTime() - new Date().getTime();

    if (isNaN(difference) || difference <= 0) return null;

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  if (!timeLeft) {
    return (
      <div className="text-center text-2xl font-bold text-green-500 mt-20">
        🎉 Countdown Complete!
      </div>
    );
  }

  return (
    <div className="text-center p-10">

      

      <div className="flex justify-center gap-6 flex-wrap">

        {Object.entries(timeLeft).map(([unit, value]) => (
          <div
            key={unit}
            className="bg-gray-800 text-white rounded-lg p-5 w-24 shadow-lg"
          >
            <div className="text-3xl font-bold">
              {value}
            </div>

            <div className="text-sm uppercase mt-2">
              {unit}
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}