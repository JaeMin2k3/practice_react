import { useEffect } from "react";

export default function CounterWithTitle({ count }: { count: number }) {
    useEffect(() => {
        document.title = `Bạn đã click ${count} lần`
    }, [count])
    return (
        <>
            <h1>Bạn đã click ${count}</h1>

        </>
    );
}