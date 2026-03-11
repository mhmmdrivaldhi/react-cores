import { useState, useEffect } from "react";

const UserGreeting = () => {
    const [greeting, setGreeting] = useState("");
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const intervalID = setInterval(() => {
            setSeconds((prev) => prev + 1)
        }, 1000)
        return () => clearInterval(intervalID)
    }, [])

    useEffect(() => {
        if(seconds == 5) {
            setGreeting("Muhammad Rivaldhi")
        }
    }, [seconds])
    return (
        <div>
            <h1>Hello, {greeting}</h1>
        </div>
    )
}

export default UserGreeting;