import { useEffect, useState } from "react";

const Timer = () => {
    const [seconds, setSeconds] = useState(0);
    useEffect(() => {
        console.log("Timer started")
        const intervalID = setInterval(() => {
            setSeconds((prev) => prev + 1)
        }, 1000)
        return () => {
            clearInterval(intervalID)
            console.log("Timer cleared")
        }
    }, [])
    return (
        <div>
            <h3>Timer : {seconds} seconds</h3>
        </div>
    )
}

export default Timer;