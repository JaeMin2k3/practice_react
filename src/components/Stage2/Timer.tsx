import { useEffect } from "react"

export default function Timer() {
    useEffect(() => {
        console.log("component mounted");
        return (() => {
            console.log("component unmounted")
        })
    }, [])
    return (
        <>
            <h1>Component Timer</h1>
        </>
    )
}