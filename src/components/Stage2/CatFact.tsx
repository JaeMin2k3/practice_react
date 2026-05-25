import { useEffect, useState } from "react"

export default function CatFact() {
    const [fact, setFact] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<Error | null>(null)
    function handleClick() {
        fetch('https://catfact.ninja/fact').then(res => res.json())
            .then(data => {
                if (data && data.fact !== fact) {
                    setFact(data.fact);
                    setLoading(false);
                }
            })
            .catch(err => {
                setError(err);
                setLoading(false);
            })
    }
    if (loading) return (
        <>
            <div>loading....</div>
            <button onClick={() => handleClick()}>click</button>
        </>
    )
    if (error) return <>error: {error.message}</>

    return (
        <>
            {!loading && <>fact:{fact}</>}
            <button onClick={() => handleClick()}>click</button>
        </>
    )
}