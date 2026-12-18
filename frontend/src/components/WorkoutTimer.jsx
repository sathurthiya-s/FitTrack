import { useState, useEffect, useRef } from "react";

export default function WorkoutTimer() {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef(null);

    // ▶️ START TIMER
    const startTimer = () => {
        if (!isRunning) {
            setIsRunning(true);
            intervalRef.current = setInterval(() => {
                setSeconds((prev) => prev + 1);
            }, 1000);
        }
    };

    // ⏸ STOP TIMER
    const stopTimer = () => {
        setIsRunning(false);
        clearInterval(intervalRef.current);
    };

    // 🔄 RESET TIMER
    const resetTimer = () => {
        setIsRunning(false);
        clearInterval(intervalRef.current);
        setSeconds(0);
    };

    // 🧮 FORMAT TIME
    const formatTime = () => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
    };

    // 🔥 AUTO CALORIES (simple logic)
    const caloriesBurned = Math.floor(seconds * 0.2);

    // Cleanup
    useEffect(() => {
        return () => clearInterval(intervalRef.current);
    }, []);

    return (
        <div className="bg-white shadow-xl rounded-2xl p-4 text-center">

            <h2 className="text-2xl font-bold mb-2">
                ⏱ Workout Timer
            </h2>
            <div className="flex justify-between">
                <div className="flex flex-col ">
                    {/* ⏱ TIMER DISPLAY */}
                    <div className="text-5xl font-bold text-blue-600 mb-2">
                        {formatTime()}
                    </div>

                    {/* 🔥 CALORIES */}
                    <p className="text-gray-600">
                        Calories Burned:
                        <span className="font-semibold ml-1">
                            {caloriesBurned}
                        </span>
                    </p>
                </div>
                {/* 🎮 CONTROLS */}
                <div className="flex flex-col justify-center item-end gap-2">
                    <div className="">
                        <button
                            onClick={startTimer}
                            className="px-5 py-1.5 mr-0.5 bg-green-500 text-white rounded-xl hover:bg-green-600 transition"
                        >
                            Start
                        </button>

                        <button
                            onClick={stopTimer}
                            className="px-5 py-1.5 bg-yellow-500 text-white rounded-xl hover:bg-yellow-600 transition"
                        >
                            Stop
                        </button>
                    </div>
                    <button
                        onClick={resetTimer}
                        className="px-5 py-1.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
                    >
                        Reset
                    </button>

                </div>
            </div>
        </div>
    );
}